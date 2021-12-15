import { makeAutoObservable, reaction } from 'mobx';

import { controller, RootController } from '../RootController';
import { web3Controller } from '../Web3Controller';
import { apiController } from '../ApiController';

import { convertWeiToEth } from 'utils/web3';
import { handleWeb3Error } from 'utils/handleWeb3Error';

import { ERoute } from 'enum/route';
import { EDragonType } from 'enum/web3';
import { EAsyncState } from 'enum/async';

import { EGGS_STAGING_CONFIG, PRESALE_AMOUNTS } from 'constants/constants';
import { ESaleStageState } from 'components/pages/main/MainPreSale/FinalStageLine/SaleStage/SaleStage';
import { commonNetworkError } from 'utils/errorHandler';

interface IPresaleEgg {
	left: number | undefined;
	price: number | undefined;
	sold: number | undefined;
	total: number | undefined;
}

interface IUserReservedEggs {
	count: number;
	isLocked: boolean;
}

export class ReserveEggsController {
	root: RootController;
	presaleEggs: {
		random: IPresaleEgg;
		epic: IPresaleEgg;
		legendary: IPresaleEgg;
	};
	userReservedEggs: {
		random: IUserReservedEggs;
		epic: IUserReservedEggs;
		legendary: IUserReservedEggs;
	};
	userAvailableEggsToBuyCount: {
		random: number;
		epic: number;
		legendary: number;
	};

	reservationPending: {
		eggsSnapshot: number | null;
		pending: boolean;
	};

	finalStageSteps: {
		state: ESaleStageState;
		price: number;
		quantity: number;
	}[];

	pendingTimeout: any = null;
	refreshInterval: any = null;

	presaleEggsLoadingStatus: EAsyncState = EAsyncState.IDLE;
	isFirstLoading = true;

	constructor(root: RootController) {
		this.root = root;

		this.presaleEggs = EGGS_STAGING_CONFIG['3'];
		this.userReservedEggs = {
			random: {
				count: 0,
				isLocked: false,
			},
			epic: {
				count: 0,
				isLocked: false,
			},
			legendary: {
				count: 0,
				isLocked: false,
			},
		};
		this.userAvailableEggsToBuyCount = {
			random: 0,
			epic: 0,
			legendary: 0,
		};
		this.reservationPending = {
			pending: false,
			eggsSnapshot: null,
		};
		this.finalStageSteps = [
			{
				state: ESaleStageState.Pending,
				price: 0.55,
				quantity: 500,
			},
			{
				state: ESaleStageState.Pending,
				price: 0.6,
				quantity: 500,
			},
			{
				state: ESaleStageState.Pending,
				price: 0.65,
				quantity: 500,
			},
			{
				state: ESaleStageState.Pending,
				price: 0.7,
				quantity: 500,
			},
			{
				state: ESaleStageState.Pending,
				price: 0.75,
				quantity: 500,
			},
		];

		(window as any).setEggsAmount = (random: number, epic: number, legendary: number) => {
			this.presaleEggs.random.left = random;
			this.presaleEggs.epic.left = epic;
			this.presaleEggs.legendary.left = legendary;
		};
		(window as any).setRandomEggPrice = (price: number) => {
			this.presaleEggs.random.price = price;
			this.setFinalEggs();
		};

		reaction(
			() => [this.presaleEggs],
			() => {
				this.setFinalEggs();
			}
		);

		makeAutoObservable(this);
	}

	setFinalEggs = () => {
		this.finalStageSteps.forEach((step, index) => {
			if (
				this.presaleEggs.random.price === undefined ||
				this.presaleEggs.random.left === undefined
			)
				return;
			const condition = (Number((this.presaleEggs.random.price - 0.55).toFixed(2)) / 5) * 100;

			if (index === condition) {
				//TODO: откоментить, когда все протестируется
				if (!this.presaleEggs.random.left) {
					return (step.state = ESaleStageState.SoldOut);
				}
				step.state = ESaleStageState.Live;
				step.quantity = this.presaleEggs.random.left;
				return;
			} else if (index < condition) {
				return (step.state = ESaleStageState.SoldOut);
			} else {
				return (step.state = ESaleStageState.Pending);
			}
		});
	};

	isMoreThanOneEgg = (eggsAmount: number) => eggsAmount > 1;

	private getPresaleEggs = async () => {
		const isFirst = this.isFirstLoading;
		if (this.isFirstLoading) {
			this.presaleEggsLoadingStatus = EAsyncState.PENDING;
			this.isFirstLoading = false;
		}

		try {
			const eggsSupply = await apiController.getEggsSupply();

			const presaleFormatted = eggsSupply.presale;

			presaleFormatted.random.price = Number(eggsSupply.presale.random.price);
			presaleFormatted.epic.price = Number(eggsSupply.presale.epic.price);
			presaleFormatted.legendary.price = Number(eggsSupply.presale.legendary.price);

			this.presaleEggs = presaleFormatted;

			this.setFinalEggs();
			const stagesWrapper = document.getElementById('stages-wrapper');
			const liveWrapper = document.getElementById('liveWrapper');
			const stagesWrapperMain = document.getElementById('stages-wrapper-main');
			const liveWrapperMain = document.getElementById('liveWrapper-main');
			if (isFirst) {
				if (stagesWrapper && liveWrapper) {
					stagesWrapper.scrollTo({
						left:
							liveWrapper.offsetLeft +
							stagesWrapper.offsetLeft +
							liveWrapper.offsetWidth / 2 -
							stagesWrapper.offsetWidth / 2 +
							16,
					});
				}
				if (stagesWrapperMain && liveWrapperMain) {
					stagesWrapperMain.scrollTo({
						left:
							liveWrapperMain.offsetLeft +
							stagesWrapperMain.offsetLeft +
							liveWrapperMain.offsetWidth / 2 -
							stagesWrapperMain.offsetWidth / 2,
					});
				}
			}

			this.presaleEggsLoadingStatus = EAsyncState.IDLE;
		} catch (e) {
			this.presaleEggsLoadingStatus = EAsyncState.ERROR;
			commonNetworkError(e);
		}
	};

	onArrive = async () => {
		if (!this.root.home.isPresaleDateNotExpired) {
			await this.getPresaleEggs();
			this.refreshInterval = setInterval(async () => {
				await this.getPresaleEggs();
			}, 20000);
		}

		await this.refresh();
	};

	onLeave = () => {
		if (this.refreshInterval) {
			clearInterval(this.refreshInterval);
		}
	};

	refresh = async () => {
		if (this.root.currentUser.isAuthorized) {
			const eggsUserSupply = await apiController.getEggsUserSupply();
			this.userReservedEggs = eggsUserSupply;

			this.userAvailableEggsToBuyCount = {
				random: PRESALE_AMOUNTS.random - eggsUserSupply.random.count,
				epic: PRESALE_AMOUNTS.epic - eggsUserSupply.epic.count,
				legendary: PRESALE_AMOUNTS.legendary - eggsUserSupply.legendary.count,
			};
		}
	};

	reset = () => {
		this.userAvailableEggsToBuyCount = {
			random: 0,
			epic: 0,
			legendary: 0,
		};
		this.userReservedEggs = {
			random: {
				count: 0,
				isLocked: false,
			},
			epic: {
				count: 0,
				isLocked: false,
			},
			legendary: {
				count: 0,
				isLocked: false,
			},
		};
	};

	private _buyEgg = async (dragonType: EDragonType, walletId: string, eggsAmount: number) => {
		try {
			const currentEggPrice = await web3Controller.getPresalePrice(dragonType);
			const ethEggPrice = parseFloat(convertWeiToEth(currentEggPrice));
			await this.setPending();
			const results = await web3Controller.buyEgg(dragonType, walletId, eggsAmount);
			await this.checkPending();
			const event = {
				transaction_id: results.transactionHash,
				value: ethEggPrice * eggsAmount,
				currency: 'USD',
				items: [
					{
						item_name: `Egg - ${dragonType}`,
						item_id: dragonType,
						price: ethEggPrice,
						item_category: 'EGG',
						item_variant: dragonType,
						quantity: eggsAmount,
					},
				],
			};
			this.root.analytics.sendEvent('purchase', {
				ecommerce: event,
			});

			this.root.home.openCongratsBuyEgg(results.transactionHash);
		} catch (e) {
			this.resetPending();
			handleWeb3Error(e);
		}
	};

	// setReservedEggsCount = (eggsCount: number) => {
	// 	let amountToSet = eggsCount;
	//
	// 	if (isNaN(amountToSet)) amountToSet = 1;
	//
	// 	if (eggsCount > MAX_EGGS_PER_USER) {
	// 		amountToSet = MAX_EGGS_PER_USER;
	// 	}
	//
	// 	if (eggsCount < MIN_EGGS_TO_RESERVE) {
	// 		amountToSet = MIN_EGGS_TO_RESERVE;
	// 	}
	//
	// 	if (this.userReservedEggs + amountToSet > MAX_EGGS_PER_USER) return;
	//
	// 	this.eggsCountToReserved = amountToSet;
	// };

	setPending = async () => {
		const supply = await apiController.getEggsUserSupply();
		this.reservationPending = {
			pending: true,
			eggsSnapshot: supply.random.count + supply.epic.count + supply.legendary.count,
		};
		return;
	};

	resetPending = () => {
		this.reservationPending = {
			pending: false,
			eggsSnapshot: null,
		};
		if (!this.pendingTimeout) return;
		clearTimeout(this.pendingTimeout);
	};

	checkPending = async () => {
		try {
			const supply = await apiController.getEggsUserSupply();
			const currentTotals = supply.random.count + supply.epic.count + supply.legendary.count;
			if (this.reservationPending.eggsSnapshot === currentTotals) {
				this.pendingTimeout = setTimeout(() => this.checkPending(), 10000);
				return;
			}
			this.resetPending();
			await this.root.home.reserveEggsController.refresh();
		} catch (e: any) {
			this.resetPending();
		}
	};

	reserve = async (dragonType: EDragonType, eggsCount: number) => {
		if (!this.root.currentUser.isRegistered()) {
			this.root.gameStartHandler().then();
			return;
		}

		if (this.root.home.isPresaleDateNotExpired) {
			this.root.toast.makeToast('Reservation has not started', 'error');
			return;
		}

		if (
			this.presaleEggs.epic.left === undefined ||
			this.presaleEggs.random.left === undefined ||
			this.presaleEggs.legendary.left === undefined
		)
			return;

		const { walletId } = this.root.currentUser;
		if (walletId) {
			await this.getPresaleEggs();
			if (
				this.presaleEggs.epic.left < 1 &&
				this.presaleEggs.random.left < 1 &&
				this.presaleEggs.legendary.left < 1
			) {
				this.root.toast.makeToast(
					'We are sorry, there are no Eggs left in this reservation round',
					'error'
				);
				return;
			}

			await this.refresh();

			if (
				(dragonType === EDragonType.Unknown &&
					this.userAvailableEggsToBuyCount.random < 1) ||
				(dragonType === EDragonType.Epic20 && this.userAvailableEggsToBuyCount.epic < 1) ||
				(dragonType === EDragonType.Legendary &&
					this.userAvailableEggsToBuyCount.legendary < 1)
			) {
				this.root.toast.makeToast(
					'We are sorry, this transaction cannot be completed, you reached your limit of 5 Eggs per wallet.',
					'error'
				);
				return;
			}

			await this._buyEgg(dragonType, walletId, eggsCount);

			await this.refresh();

			setTimeout(async () => {
				if (this.root.router.currentPage === ERoute.Main) {
					await this.onArrive();
					await this.refresh();
				}
			}, 35000);
		} else {
			await controller.gameStartHandler();
		}
	};
}
