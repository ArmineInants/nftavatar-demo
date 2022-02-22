import { makeAutoObservable, reaction } from 'mobx';

import { controller, RootController } from '../RootController';
import { web3Controller } from '../Web3Controller';
import { apiController } from '../ApiController';

import { convertWeiToEth } from 'utils/web3';
import { handleWeb3Error } from 'utils/handleWeb3Error';

import { ERoute } from 'enum/route';
import { EAsyncState } from 'enum/async';

import { STAGING_CONFIG, PRESALE_AMOUNTS } from 'constants/constants';
import { commonNetworkError } from 'utils/errorHandler';

export enum ESaleStageState {
	Pending,
	Live,
	SoldOut,
}

interface IPresale {
	left: number | undefined;
	price: number | undefined;
	sold: number | undefined;
	total: number | undefined;
}

interface IUserReservedItems {
	count: number;
	isLocked: boolean;
}

export class ReservesController {
	root: RootController;
	presales: IPresale;
	userReservedItems: IUserReservedItems;
	userAvailablesToBuyCount: number;
	reservationPending: {
		itemsSnapshot: number | null;
		pending: boolean;
	};

	finalStageSteps: {
		state: ESaleStageState;
		price: number;
		quantity: number;
	}[];

	pendingTimeout: any = null;
	refreshInterval: any = null;

	presalesLoadingStatus: EAsyncState = EAsyncState.IDLE;
	isFirstLoading = true;

	constructor(root: RootController) {
		this.root = root;

		this.presales = STAGING_CONFIG['1'];
		this.userReservedItems = {
			count: 0,
			isLocked: false,
		};
		this.userAvailablesToBuyCount = 0;
		this.reservationPending = {
			pending: false,
			itemsSnapshot: null,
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
			//Отключение 0.7 и 0.75 этапов
			// {
			// 	state: ESaleStageState.Pending,
			// 	price: 0.7,
			// 	quantity: 500,
			// },
			// {
			// 	state: ESaleStageState.Pending,
			// 	price: 0.75,
			// 	quantity: 500,
			// },
		];

		(window as any).setsAmount = (left: number) => {
			this.presales.left = left;
		};
		(window as any).setPrice = (price: number) => {
			this.presales.price = price;
			this.setFinals();
		};

		reaction(
			() => [this.presales],
			() => {
				this.setFinals();
			}
		);

		makeAutoObservable(this);
	}

	setFinals = () => {
		this.finalStageSteps.forEach((step, index) => {
			if (this.presales.price === undefined || this.presales.left === undefined) return;
			const condition = (Number((this.presales.price - 0.55).toFixed(2)) / 5) * 100;

			if (index === condition) {
				//TODO: откоментить, когда все протестируется
				if (!this.presales.left) {
					return (step.state = ESaleStageState.SoldOut);
				}
				step.state = ESaleStageState.Live;
				step.quantity = this.presales.left;
				return;
			} else if (index < condition) {
				return (step.state = ESaleStageState.SoldOut);
			} else {
				return (step.state = ESaleStageState.Pending);
			}
		});
	};

	isMoreThanOne = (itemsAmount: number) => itemsAmount > 1;

	private getPresales = async () => {
		// const isFirst = this.isFirstLoading;
		if (this.isFirstLoading) {
			this.presalesLoadingStatus = EAsyncState.PENDING;
			this.isFirstLoading = false;
		}

		try {
			const itemsSupply = await apiController.getSupply();

			const presaleFormatted = itemsSupply.presale;

			presaleFormatted.random.price = Number(itemsSupply.presale.random.price);
			presaleFormatted.epic.price = Number(itemsSupply.presale.epic.price);
			presaleFormatted.legendary.price = Number(itemsSupply.presale.legendary.price);

			this.presales = presaleFormatted;

			this.setFinals();
			// const stagesWrapper = document.getElementById('stages-wrapper');
			// const stagesWrapperMain = document.getElementById('stages-wrapper-main');
			// const liveWrapperMain = document.getElementById('liveWrapper-main');
			// if (isFirst) {
			// 	if (stagesWrapper && liveWrapperMain) {
			// 		stagesWrapper.scrollTo({
			// 			left:
			// 				liveWrapperMain.offsetLeft +
			// 				stagesWrapper.offsetLeft +
			// 				liveWrapperMain.offsetWidth / 2 -
			// 				stagesWrapper.offsetWidth / 2 -
			// 				500,
			// 		});
			// 	}
			// 	if (stagesWrapperMain && liveWrapperMain) {
			// 		stagesWrapperMain.scrollTo({
			// 			left:
			// 				liveWrapperMain.offsetLeft +
			// 				stagesWrapperMain.offsetLeft +
			// 				liveWrapperMain.offsetWidth / 2 -
			// 				stagesWrapperMain.offsetWidth / 2,
			// 		});
			// 	}
			// }

			this.presalesLoadingStatus = EAsyncState.IDLE;
		} catch (e) {
			this.presalesLoadingStatus = EAsyncState.ERROR;
			commonNetworkError(e);
		}
	};

	onArrive = async () => {
		this.isFirstLoading = true;
		if (!this.root.home.isPresaleDateNotExpired) {
			await this.getPresales();
			this.refreshInterval = setInterval(async () => {
				await this.getPresales();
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
			const itemsUserSupply = await apiController.getUserSupply();
			this.userReservedItems = itemsUserSupply;

			this.userAvailablesToBuyCount = PRESALE_AMOUNTS - itemsUserSupply.count;
		}
	};

	reset = () => {
		this.userAvailablesToBuyCount = 0;
		this.userReservedItems = {
			count: 0,
			isLocked: false,
		};
	};

	private _buy = async (walletId: string, itemsAmount: number) => {
		try {
			const currentPrice = await web3Controller.getPresalePrice();
			// const currentPrice = 0.1;
			const ethPrice = parseFloat(convertWeiToEth(currentPrice));
			await this.setPending();
			const results = await web3Controller.buy(walletId, itemsAmount);
			await this.checkPending();
			const event = {
				transaction_id: results.transactionHash,
				value: ethPrice * itemsAmount,
				currency: 'USD',
				items: [
					{
						// item_name: ` - ${dragonType}`,
						// item_id: dragonType,
						price: ethPrice,
						item_category: 'Baby',
						// item_variant: dragonType,
						quantity: itemsAmount,
					},
				],
			};
			this.root.analytics.sendEvent('purchase', {
				ecommerce: event,
			});

			this.root.home.openCongratsBuyNovatar(results.transactionHash);
		} catch (e) {
			this.resetPending();
			handleWeb3Error(e);
		}
	};

	// setReservedsCount = (itemsCount: number) => {
	// 	let amountToSet = itemsCount;
	//
	// 	if (isNaN(amountToSet)) amountToSet = 1;
	//
	// 	if (itemsCount > MAX_itemsPER_USER) {
	// 		amountToSet = MAX_itemsPER_USER;
	// 	}
	//
	// 	if (itemsCount < MIN_itemsTO_RESERVE) {
	// 		amountToSet = MIN_itemsTO_RESERVE;
	// 	}
	//
	// 	if (this.userReservedItems + amountToSet > MAX_itemsPER_USER) return;
	//
	// 	this.itemsCountToReserved = amountToSet;
	// };

	setPending = async () => {
		const supply = await apiController.getUserSupply();
		this.reservationPending = {
			pending: true,
			itemsSnapshot: supply.count + supply.count + supply.count,
		};
		return;
	};

	resetPending = () => {
		this.reservationPending = {
			pending: false,
			itemsSnapshot: null,
		};
		if (!this.pendingTimeout) return;
		clearTimeout(this.pendingTimeout);
	};

	checkPending = async () => {
		try {
			const supply = await apiController.getUserSupply();
			const currentTotals = supply.count + supply.count + supply.count;
			if (this.reservationPending.itemsSnapshot === currentTotals) {
				this.pendingTimeout = setTimeout(() => this.checkPending(), 10000);
				return;
			}
			this.resetPending();
			await this.root.home.reserveController.refresh();
		} catch (e: any) {
			this.resetPending();
		}
	};

	reserve = async (itemsCount: number) => {
		if (!this.root.currentUser.isRegistered()) {
			this.root.gameStartHandler().then();
			return;
		}

		if (this.root.home.isPresaleDateNotExpired) {
			this.root.toast.makeToast('Reservation has not started', 'error');
			return;
		}

		if (this.presales.left === undefined) return;

		const { walletId } = this.root.currentUser;
		if (walletId) {
			await this.getPresales();
			if (this.presales.left < 1) {
				this.root.toast.makeToast(
					'We are sorry, there are no s left in this reservation round',
					'error'
				);
				return;
			}

			await this.refresh();

			if (this.userAvailablesToBuyCount < 1) {
				this.root.toast.makeToast(
					'We are sorry, this transaction cannot be completed, you reached your limit of 5 s per wallet.',
					'error'
				);
				return;
			}

			await this._buy(walletId, itemsCount);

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
