import { makeAutoObservable, observe } from 'mobx';
import { ERoute } from 'enum/route';
import { EDragonStatus } from 'enum/DragonStatus';
import { WSConnectRoutes, WSMsgTypes } from 'enum/websockets';
import { EFightPreparingState } from 'enum/battleRequests';
import {
	IActiveBattleRequestProps,
	IBattle,
	IFightFeeProps,
	IPickedDragonFighters,
} from 'interfaces/Battle';
import { langService } from 'services/LangService';
import { WebSocketsService } from 'services/WebSocketsService';
import { battleRequestModalOptions, PICKED_DRAGONS_DEFAULT } from 'constants/battleRequests';
import { PLACEHOLDER_JWT } from 'constants/constants';
import { apiController } from 'controllers/ApiController';
import { RootController } from 'controllers/RootController';
import { WebSocketConnection } from 'controllers/util/WebSocketsController';
import { BattleModalController } from 'controllers/battleRequests/BattleModalController';
import { TimerController } from 'controllers/util/TimerController';
import { web3Controller } from 'controllers/Web3Controller';
import {
	isBattleRequestModeCall,
	// isBattleRequestModeInvite,
	isBattleRequestStateComplete,
	isBattleRequestStatePurchase,
} from 'utils/conditions';
import { EDragonSort, IDragon } from 'interfaces/Dragon';
import { EFightAwardTypes } from 'interfaces/arena/types';
import { commonNetworkError } from 'utils/errorHandler';

export class BattleRequestsController {
	root: RootController;

	/** активные запросы на бой */
	requestsList: IActiveBattleRequestProps[] = [];

	/** активный запрос боя */
	activeBattleRequest: IActiveBattleRequestProps | null = null;

	/** данные о стоимости боя */
	fightFee: IFightFeeProps | null = null;

	/** Модальное окно боя, с отображением результатов поединка */
	battleModal: BattleModalController;

	/** Выбранные в данный момент драконы-бойцы */
	pickedDragonFighters: IPickedDragonFighters = PICKED_DRAGONS_DEFAULT;

	/** Текущее real-time соединение для взаимодействия насчет запросов боя */
	WSBattleinvite: WebSocketConnection | null = null;

	/** Текущая активная цепочка действий для запроса на бой */
	activeFlow: Iterator<any> | null = null;

	constructor(root: RootController) {
		this.root = root;
		this.battleModal = new BattleModalController();

		/** Чтобы работали поля связанные с генераторами, их надо исключить из наблюдения */
		makeAutoObservable(this, {
			activeFlow: false,
			generateInviteFlow: false,
			generateCallFlow: false,
		});

		/** При изменении поля выбранных драконов-бойцов, запрос информации по стоимости транзакции */
		observe(this.pickedDragonFighters, async () => {
			if (!this.pickedDragonFighters.opponentDragon) return;
			if (!this.pickedDragonFighters.userDragon) return;

			await this.getFightCost(
				this.pickedDragonFighters.opponentDragon.id,
				this.pickedDragonFighters.userDragon.id
			);
		});
	}

	/** Если true, значит таймер нужно показать */
	get showTimer(): boolean {
		return (
			isBattleRequestModeCall(this.activeBattleRequest?.mode) &&
			this.activeBattleRequest?.state === EFightPreparingState.PendingAccept
		);
	}

	/** Если true, значит выбраны оба дракона */
	get isDragonsPicked(): boolean {
		return Boolean(
			this.pickedDragonFighters.userDragon && this.pickedDragonFighters.opponentDragon
		);
	}

	initBattleRequestsSockets = (): void => {
		try {
			this.WSBattleinvite = this.root.websockets.createConnection(
				WSConnectRoutes.BattleInvite,
				{
					onmessage: [
						this.listenBattleInvite,
						this.listenBattleError,
						this.listenCurrentFights,
					],
				}
			);
		} catch (e) {
			console.error('Cant reach battle websocket connection', e);
		}
	};

	/**
	 * Сброс состояния контроллера
	 * @param clearActiveBattleRequest - если true, будет сброшено состояние активного запроса боя и его флоу
	 */
	reset = (clearActiveBattleRequest?: boolean): void => {
		this.pickedDragonFighters = PICKED_DRAGONS_DEFAULT;

		if (clearActiveBattleRequest) {
			this.activeFlow = null;
			this.activeBattleRequest?.timer.stop();
			this.activeBattleRequest = null;
		}
	};

	/**
	 * Очистка протухшего запроса
	 * @description срабатывает когда истекает время запроса
	 */
	removeRequest = (id: string): void => {
		this.requestsList = this.requestsList.filter((request) => request.entity.fightId !== id);

		this.root.arena.dragonListUser?.dragons.forEach((dragon) => {
			if (
				!this.requestsList.find(
					(request) =>
						request.entity.dragons.defender.id === dragon.id ||
						request.entity.dragons.attacker.id === dragon.id
				)
			) {
				dragon.requests = [];
			}
		});

		if (this.root.dragonPage?.requests) {
			this.root.dragonPage.requests = this.root.dragonPage.requests.filter(
				(request) => request.entity.fightId !== id
			);
		}

		this.setRequestsForUserDragonsOnArena();
	};

	/** Инициализация тестового приглашения на бой */
	initTestInvite = (): void => {
		setTimeout(() => {
			this.WSBattleinvite?.send({
				type: WSMsgTypes.BattleInvite,
				token: PLACEHOLDER_JWT,
			});
		}, 3000);
	};

	initTestRequestToUserDragon = async (defenderId: string, attackerId: string): Promise<void> => {
		await apiController.initTestBattleRequest(defenderId, attackerId);
	};

	setRequestsForUserDragonsOnArena = (): void => {
		this.requestsList.forEach((request) => {
			const userDragon = this.root.arena.getUserDragonsOnArenaById(
				request.entity.dragons.defender.id
			);
			if (userDragon) {
				userDragon.requests = [];
			}
		});
		this.requestsList.forEach((request) => {
			const userDragon = this.root.arena.getUserDragonsOnArenaById(
				request.entity.dragons.defender.id
			);
			if (userDragon) {
				userDragon.requests = [...(userDragon.requests || []), request];
			}
		});
	};

	/**
	 * Слушатель рил-тайм события получения текущих запросов на бой
	 * @param event - объект real-time события
	 * @description срабатывает при появлении запроса на бой, изменение статуса или при подключении к сокет-соединения
	 */
	listenCurrentFights = async (event: MessageEvent): Promise<void> => {
		if (!WebSocketsService.isWSMsgTypeCurrentFights(event)) return;

		const message = JSON.parse(event.data);

		if (!message?.value) return;

		this.requestsList = message.value.map((request: IBattle) => ({
			entity: request,
			timer: new TimerController({
				intervalMs: 1000,
				// startCount: 60,
				startCount: request.createdAt - new Date().getTime() + 60000,
				onExpire: () => this.removeRequest(request.fightId),
			}),
		}));

		this.requestsList.forEach((request) => {
			request.timer.start();
		});

		this.setRequestsForUserDragonsOnArena();

		return;
	};

	/**
	 * Слушатель рил-тайм события приглашения на бой
	 * @param event - объект real-time события
	 * @description срабатывает при появлении запроса на бой
	 */
	listenBattleInvite = async (event: MessageEvent): Promise<void> => {
		if (!WebSocketsService.isWSMsgTypeBattleInvite(event)) return;

		const message = JSON.parse(event.data);

		if (!message?.value) return;

		const battleRequestEntity = message.value;

		this.reset(true);

		this.activeBattleRequest = {
			entity: battleRequestEntity,
			timer: new TimerController({
				intervalMs: 1000,
				startCount: 15000,
				onExpire: () => (this.activeBattleRequest = null),
			}),
			state: EFightPreparingState.Initial,
			mode: 'invite',
		};

		await this.getFightCost(
			battleRequestEntity.dragons.attacker.id,
			battleRequestEntity.dragons.defender.id
		);

		this.activeBattleRequest.timer.start();

		if (this.root.router.currentPage !== ERoute.Arena) {
			this.root.router.addHighlightedPage(ERoute.Arena);
			this.root.toast.makeToast(
				langService.getTranslationByPath('notifications', 'newBattleInviteReceived')
			);

			return;
		}
	};

	/**
	 * Слушатель рил-тайм события ошибки во время процесса вызова на бой / боя
	 * @param event - объект real-time события
	 */
	listenBattleError = (event: MessageEvent): void => {
		if (!WebSocketsService.isWSMsgTypeBattleError(event)) return;

		const message = JSON.parse(event.data);

		if (message) {
			console.error(message);
			this.root.toast.makeToast(message, 'error');
		}

		this.reset(true);
		this.root.router.changePage(ERoute.Arena);
	};

	/**
	 * Слушатель рил-тайм события оплаты боя опонентом
	 * @param nextState - следующее состояние activeBattleRequest после выполнения операции
	 * @description срабатывает при появлении сообщения о том, что бой оплачен опонентом
	 */
	listenOpponentPayment =
		(nextState: EFightPreparingState) =>
		(event: MessageEvent): void => {
			if (!WebSocketsService.isWSMsgTypeBattlePaid(event)) return;

			const message = JSON.parse(event.data);

			if (!message || !this.activeBattleRequest) return;

			this.activeBattleRequest.state = nextState;

			this.activeFlow?.next();
		};

	/**
	 * Слушатель рил-тайм события вызова на бой
	 * @param event - объект real-time события
	 * @description срабатывает на ответ после инициации вызова на бой, получая сущность текущего боя для работы
	 */
	listenBattleCall = (event: MessageEvent): void => {
		if (!WebSocketsService.isWSMsgTypeBattleCall(event)) return;

		const battleRequestEntity = JSON.parse(JSON.parse(event.data)?.value);

		if (!battleRequestEntity) return;

		this.activeBattleRequest = {
			entity: battleRequestEntity,
			timer: new TimerController({
				intervalMs: 1000,
				startCount: 15000,
				onExpire: () => {
					this.root.toast.makeToast(
						langService.getTranslationByPath(
							'notifications',
							'opponentRejectedBattleRequest'
						),
						'error'
					);
					this.reset(true);
				},
			}),
			state: EFightPreparingState.Initial,
			mode: 'call',
		};

		this.activeBattleRequest.timer.start();
		this.activeBattleRequest.state = EFightPreparingState.PendingAccept;
		this.activeFlow?.next();
	};

	/**
	 * Слушатель рил-тайм события принятия вызова
	 * @param event - объект real-time события
	 * @description срабатывает на после принятия опонентом боя
	 */
	listenBattleAccept = (event: MessageEvent): void => {
		if (!WebSocketsService.isWSMsgTypeBattleAccept(event)) return;
		if (!this.activeBattleRequest) return;

		const battleRequestEntity = JSON.parse(JSON.parse(event.data)?.value);

		if (!battleRequestEntity) return;

		this.activeBattleRequest.timer.stop();
		this.activeBattleRequest.state = EFightPreparingState.PendingPayment;
		this.activeFlow?.next();
	};

	/**
	 * Входная точка для старта цепочки действий "отправка пришлашения на бой" со стороны пользователя
	 * @param firstDragonId - идентификатор дракона опонента
	 * @param secondDragonId - идентификатор дракона пользователя
	 */
	initCallToFight = async (firstDragonId?: string, secondDragonId?: string): Promise<void> => {
		if (!firstDragonId || !secondDragonId) return;

		try {
			this.activeFlow = this.generateCallFlow();
			this.activeFlow.next();
			await apiController.initBattleRequest(firstDragonId, secondDragonId);

			this.reset();
		} catch (e) {
			console.error(e);
			this.reset(true);
			this.root.toast.makeToast(
				langService.getTranslationByPath('notifications', 'battleInviteError'),
				'error'
			);
		}
	};

	loadDragon = async (dragonId: string): Promise<void> => {
		try {
			const dragon: any = await apiController.getDragonSelf(dragonId);
			if (!dragon) {
				throw new Error('Dragon not found');
			}
			if (dragon.data.result.owner.walletId === this.root.currentUser.walletId) {
				this.pickedDragonFighters.userDragon = dragon.data.result;
			} else {
				this.pickedDragonFighters.opponentDragon = dragon.data.result;
			}
		} catch (e) {
			commonNetworkError(e);
		}
	};

	showDragonsByUser = async (): Promise<string | undefined> => {
		if (this.root.currentUser.isBlocked) {
			this.root.toast.makeToast(
				langService.getTranslationByPath('user', 'yourAccountBlocked'),
				'error'
			);
			return;
		}

		try {
			const userDragonId = await this.root.dragonInventory.pickDragon({
				paramsOverride: {
					status: [EDragonStatus.None],
					sortBy: EDragonSort.TYPE,
				},
				modalOptions: battleRequestModalOptions.byUser,
			});

			const response = await apiController.getDragonSelf(userDragonId);
			const userDragonEntity = response.data.result;

			return (this.pickedDragonFighters.userDragon = userDragonEntity);
		} catch (err) {
			console.error(err);
		}
	};

	showDragonsByOpponents = async (): Promise<void> => {
		if (this.root.currentUser.isBlocked) {
			this.root.toast.makeToast(
				langService.getTranslationByPath('user', 'yourAccountBlocked'),
				'error'
			);
			return;
		}

		try {
			const opponentDragonId = await this.root.dragonInventory.pickDragon({
				paramsOverride: {
					status: [EDragonStatus.InArena],
					sortBy: EDragonSort.TYPE,
				},
				modalOptions: battleRequestModalOptions.byOpponent,
			});
			const response = await apiController.getDragonSelf(opponentDragonId);
			const opponentDragon = response.data.result;

			this.pickedDragonFighters.opponentDragon = opponentDragon;

			return opponentDragon;
		} catch (err) {
			console.error(err);
		}
	};

	/** Самостоятельный отказ от боя дефендером */
	rejectBattleInvite = async (fightId: string): Promise<void> => {
		try {
			await apiController.rejectBattleInvite(fightId);

			this.removeRequest(fightId);
		} catch (err) {
			console.error(err);
		}
	};

	/**
	 * Входная точка для старта цепочки действий "принятие приглашения на бой" со стороны пользователя
	 */
	acceptBattleInvite = async (fightId: string): Promise<void> => {
		// if (this.activeBattleRequest && isBattleRequestModeInvite(this.activeBattleRequest.mode)) {
		// 	this.root.router.changePage(ERoute.ArenaFightPreparing);

		// 	this.WSBattleinvite?.send({
		// 		type: WSMsgTypes.BattleAccept,
		// 		token: PLACEHOLDER_JWT,
		// 		value: JSON.stringify(this.activeBattleRequest.entity),
		// 	});

		// 	this.activeBattleRequest.state = EFightPreparingState.Purchase;
		// 	this.activeBattleRequest.timer.stop();

		// 	this.activeFlow = this.generateInviteFlow();
		// 	this.activeFlow.next();
		// }
		try {
			const response = await apiController.acceptBattleInvite(fightId);

			window.open(ERoute.ArenaBattle + '/' + response.data.fightHash, '_blank')?.focus();
		} catch (err) {
			console.error(err);
		}
	};

	/**
	 * Инициация оплаты этапа для пользователя
	 * @param nextState - следующее состояние activeBattleRequest после выполнения операции
	 */
	initUserPayment = async (nextState: EFightPreparingState): Promise<void> => {
		if (!this.activeBattleRequest) return;
		if (!isBattleRequestStatePurchase(this.activeBattleRequest.state)) return;

		try {
			if (!this.fightFee?.fight) {
				throw new Error('Fight fee is not calculated');
			}

			const { attacker, defender } = this.activeBattleRequest.entity.dragons;

			const usersDragon = this.getUsersDragonId([attacker, defender]);

			if (!usersDragon) {
				throw new Error('User must own one of dragons');
			}

			await web3Controller.acceptBattle(
				attacker.id,
				defender.id,
				usersDragon,
				123456789, // <--- TODO убрать при интеграции
				EFightAwardTypes.Dragon,
				'0', // <--- ставка если на бабло
				this.fightFee?.fight.toString()
			);

			this.WSBattleinvite?.send({
				type: WSMsgTypes.BattlePaid,
				token: PLACEHOLDER_JWT,
				value: JSON.stringify(this.activeBattleRequest.entity),
			});

			this.activeBattleRequest.state = nextState;
			this.activeFlow?.next();
		} catch (e) {
			this.reset(true);
			this.root.router.changePage(ERoute.Arena);
			this.root.toast.makeToast(
				langService.getTranslationByPath('errors', 'paymentError'),
				'error'
			);
			this.WSBattleinvite?.send({
				type: WSMsgTypes.BattleError,
				token: PLACEHOLDER_JWT,
				value: 'payment-error',
			});
			console.error(e);
		}
	};

	/**
	 * Завершает цепочки действий по приготовлению к бою в любом флоу и стартует сам процесс боя
	 */
	startFight = (): void => {
		if (!this.activeBattleRequest?.entity) return;
		if (!isBattleRequestStateComplete(this.activeBattleRequest.state)) return;

		const onBattleFinish = () => {
			this.reset(true);
			this.root.router.changePage(ERoute.Arena);
		};

		this.battleModal?.openBattleModal(
			this.activeBattleRequest.entity as IBattle,
			onBattleFinish
		);
	};

	/** Генератор цепочки действий "принятие приглашения на бой" */
	*generateInviteFlow(): Iterator<any> {
		yield this.initUserPayment(EFightPreparingState.PendingPayment);

		const handler = this.listenOpponentPayment(EFightPreparingState.Completed);

		yield this.WSBattleinvite?.addHandler(handler, 'onmessage');

		this.WSBattleinvite?.removeHandler(handler, 'onmessage');

		yield this.startFight();
	}

	/** Генератор цепочки действий "отправка приглашения на бой" */
	*generateCallFlow(): Iterator<any> {
		yield this.WSBattleinvite?.addHandler(this.listenBattleCall, 'onmessage');

		this.WSBattleinvite?.removeHandler(this.listenBattleCall, 'onmessage');

		yield this.WSBattleinvite?.addHandler(this.listenBattleAccept, 'onmessage');

		this.WSBattleinvite?.removeHandler(this.listenBattleAccept, 'onmessage');
		const handler = this.listenOpponentPayment(EFightPreparingState.Purchase);

		yield this.WSBattleinvite?.addHandler(handler, 'onmessage');

		this.WSBattleinvite?.removeHandler(handler, 'onmessage');

		yield this.initUserPayment(EFightPreparingState.Completed);

		yield this.startFight();
	}

	/**
	 * Получить данные о стоимости боя
	 * @param firstDragonId - идентификатор дракона опонента
	 * @param secondDragonId - идентификатор дракона пользователя
	 */
	getFightCost = async (firstDragonId: string, secondDragonId: string): Promise<void> => {
		// const response = await apiController.getFightCost(firstDragonId, secondDragonId);
		// this.fightFee = {
		// 	fight: parseFloat(response.data.fightFee),
		// 	transaction: response.data.transactionFee,
		// };
	};

	getUsersDragonId = (dragons: IDragon[]): string | null => {
		const currentUser = this.root.currentUser;
		const usersDragons = dragons.filter(
			(dragon) => currentUser.walletId?.toUpperCase() === dragon.owner?.id?.toUpperCase()
		);

		if (usersDragons.length >= 2) {
			throw new Error('User cannot fight with themselves');
		}

		return usersDragons.length ? usersDragons[0].id : null;
	};
}
