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

export enum ESalePhaseTitle {
	phase1 = 'Phase 1',
	phase2 = 'Phase 2',
	auction = 'Dutch Auction',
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

export interface IPhase {
	title: ESalePhaseTitle;
	state: ESaleStageState;
	startPrice: number;
	quantity: number;

}

export interface IPhaseStep {
	state: ESaleStageState;
	price: number;
	quantity: number;
}

export class ReservesController {
	root: RootController;
	presale: IPresale;
	userReservedItems: IUserReservedItems;
	userAvailablesToBuyCount: number;
	reservationPending: {
		itemsSnapshot: number | null;
		pending: boolean;
	};

	activePhaseSteps: IPhaseStep[];
	phase2steps: IPhaseStep[];
	phases: {[key: number]: IPhase};

	pendingTimeout: any = null;
	refreshInterval: any = null;

	presaleLoadingStatus: EAsyncState = EAsyncState.IDLE;
	isFirstLoading = true;

	constructor(root: RootController) {
		this.root = root;

		this.presale = STAGING_CONFIG['1'];
		this.userReservedItems = {
			count: 0,
			isLocked: false,
		};
		this.userAvailablesToBuyCount = 5;
		this.reservationPending = {
			pending: false,
			itemsSnapshot: null,
		};
		this.activePhaseSteps = [
			{
				state: ESaleStageState.SoldOut,
				price: 0.1,
				quantity: 1500,
			},
			{
				state: ESaleStageState.Live,
				price: 0.11,
				quantity: 500,
			},
			{
				state: ESaleStageState.Pending,
				price: 0.12,
				quantity: 1000,
			},
			{
				state: ESaleStageState.Pending,
				price: 0.13,
				quantity: 1000,
			},
			{
				state: ESaleStageState.Pending,
				price: 0.14,
				quantity: 1000,
			},
			{
				state: ESaleStageState.Pending,
				price: 0.15,
				quantity: 1000,
			},
			{
				state: ESaleStageState.Pending,
				price: 0.16,
				quantity: 1000,
			},
			{
				state: ESaleStageState.Pending,
				price: 0.17,
				quantity: 1000,
			},
			{
				state: ESaleStageState.Pending,
				price: 0.18,
				quantity: 1000,
			},
			{
				state: ESaleStageState.Pending,
				price: 0.19,
				quantity: 1000,
			},
		];
		this.phase2steps = [
			{
				state: ESaleStageState.Pending,
				price: 0.2,
				quantity: 1500,
			},
			{
				state: ESaleStageState.Pending,
				price: 0.21,
				quantity: 500,
			},
			{
				state: ESaleStageState.Pending,
				price: 0.22,
				quantity: 1000,
			},
			{
				state: ESaleStageState.Pending,
				price: 0.23,
				quantity: 1000,
			},
			{
				state: ESaleStageState.Pending,
				price: 0.24,
				quantity: 1000,
			},
			{
				state: ESaleStageState.Pending,
				price: 0.25,
				quantity: 1000,
			},
			{
				state: ESaleStageState.Pending,
				price: 0.26,
				quantity: 1000,
			},
			{
				state: ESaleStageState.Pending,
				price: 0.27,
				quantity: 1000,
			},
			{
				state: ESaleStageState.Pending,
				price: 0.28,
				quantity: 1000,
			},
			{
				state: ESaleStageState.Pending,
				price: 0.29,
				quantity: 1000,
			},
		];
		this.phases = {
			1: {
				title: ESalePhaseTitle.phase1,
				state: ESaleStageState.Live,
				startPrice: 0.1,
				quantity: 1500,
			},
			2: {
				title: ESalePhaseTitle.phase2,
				state: ESaleStageState.SoldOut,
				startPrice: 0.2,
				quantity: 500,
			},
			3: {
				title: ESalePhaseTitle.auction,
				state: ESaleStageState.Pending,
				startPrice: 0.8,
				quantity: 1000,
			},
		}

		reaction(
			() => [this.presale],
			() => {
				this.setFinals();
			}
		);

		makeAutoObservable(this);
	}

	setFinals = () => {
		this.activePhaseSteps.forEach((step, index) => {
			if (this.presale.price === undefined || this.presale.left === undefined) return;
			// const condition = (Number(((this.root.convertGweiToEth(this.presale.price) || 0) - 0.1).toFixed(2)) / 10) * 100;
			const condition = (Number((step.price - 0.1).toFixed(2)) / 10) * 100;
			console.log(index, condition, this.presale.price, this.root.convertGweiToEth(this.presale.price) )

			if (index === condition) {
				//TODO: откоментить, когда все протестируется
				if (this.presale.left <= 0) {
					return (step.state = ESaleStageState.SoldOut);
				}
				step.state = ESaleStageState.Live;
				step.quantity = this.presale.left;
				return;
			} else if (index < condition) {
				return (step.state = ESaleStageState.SoldOut);
			} else {
				console.log('pending')
				return (step.state = ESaleStageState.Pending);
			}
		});
	};

	isMoreThanOne = (itemsAmount: number) => itemsAmount > 1;

	private getPresales = async () => {
		// const isFirst = this.isFirstLoading;
		if (this.isFirstLoading) {
			this.presaleLoadingStatus = EAsyncState.PENDING;
			this.isFirstLoading = false;
		}

		try {
			const itemsSupply = await apiController.getSupply();

			const presale = itemsSupply.marketState.presale;

			const presaleFormatted: any = {};

			presaleFormatted.price = Number(presale.price);
			presaleFormatted.total = Number(presale.count);
			presaleFormatted.sold = Number(presale.reserved);
			presaleFormatted.left = Number(presale.count) - Number(presale.reserved);

			this.presale = presaleFormatted;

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

			this.presaleLoadingStatus = EAsyncState.IDLE;
		} catch (e) {
			this.presaleLoadingStatus = EAsyncState.ERROR;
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
		if (this.root.currentUser.isRegistered()) {
			const itemsUserSupply = await apiController.getUserSelf();
			this.userReservedItems = {
				count: itemsUserSupply.state.reserved,
				isLocked: false,
			};

			this.userAvailablesToBuyCount = PRESALE_AMOUNTS - itemsUserSupply.state.reserved;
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
			const ethPrice = parseFloat(convertWeiToEth(currentPrice));
			await this.setPending();
			const results = await web3Controller.buy(walletId, itemsAmount);
			await this.checkPending();
			const event = {
				transactionId: results.transactionHash,
				transactionTotal: ethPrice * itemsAmount,
				transactionProducts: [
					{
						sku: results.transactionIndex,
						name: results.type,
						price: ethPrice,
						quantity: itemsAmount,
					},
				],
			};
			this.root.analytics.sendEvent('purchase', {
				ecommerce: event,
			});

			this.root.home.openCongratsBuyNovatar(results.transactionHash);
			this.resetPending();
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
		if (this.root.currentUser.isRegistered()) {
			const supply = await apiController.getUserSelf();
			this.reservationPending = {
				pending: true,
				itemsSnapshot: supply.state.reserved,
			};
			return;
		} else {
			this.reservationPending.pending = true;
		}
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
		if (this.root.currentUser.isRegistered()) {
			try {
				const supply = await apiController.getUserSelf();
				const currentTotals = supply.state.reserved;
				if (this.reservationPending.itemsSnapshot === currentTotals) {
					this.pendingTimeout = setTimeout(() => this.checkPending(), 10000);
					return;
				}
				this.resetPending();
				await this.root.home.reserveController.refresh();
			} catch (e: any) {
				this.resetPending();
			}
		}
	};

	reserve = async (itemsCount: number) => {
		if (!this.root.currentUser.walletId) {
			this.root.gameStartHandler().then();
			return;
		}

		if (this.root.home.isPresaleDateNotExpired) {
			this.root.toast.makeToast('Reservation has not started', 'error');
			return;
		}

		if (this.presale.left === undefined) return;

		const { walletId } = this.root.currentUser;
		if (walletId) {
			await this.getPresales();
			if (this.presale.left < 1) {
				this.root.toast.makeToast(
					'We are sorry, there are no Novatars left in this reservation round',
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
