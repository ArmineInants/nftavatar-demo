import { makeAutoObservable, reaction } from 'mobx';

import { controller, RootController } from '../RootController';
import { web3Controller } from '../Web3Controller';
import { apiController } from '../ApiController';

import { convertWeiToEth } from 'utils/web3';
import { handleWeb3Error } from 'utils/handleWeb3Error';

import { ERoute } from 'enum/route';
import { EAsyncState } from 'enum/async';

import { STAGING_CONFIG, PRESALE_AMOUNTS, STEPS_CONFIG } from 'constants/constants';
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
	isActive?: boolean;
	title?: string;
	isSoon?: boolean;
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
	activePhase: '1' | '2';
	activePhaseSteps: IPhaseStep[];
	phase1steps: IPhaseStep[];
	phase2steps: IPhaseStep[];
	phases: {[key: number]: IPhase};
	currentSale: IPhaseStep;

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
		this.activePhase = '1';
		this.currentSale = STEPS_CONFIG[this.activePhase][1];
		this.activePhaseSteps = STEPS_CONFIG[this.activePhase];
		this.phase1steps = STEPS_CONFIG['1'];
		this.phase2steps = STEPS_CONFIG['2'];
		this.phases = {
			1: {
				title: ESalePhaseTitle.phase1,
				state: ESaleStageState.Live,
				startPrice: 0.1,
				quantity: 10000,
			},
			2: {
				title: ESalePhaseTitle.phase2,
				state: ESaleStageState.Pending,
				startPrice: 0.2,
				quantity: 10000,
			},
			3: {
				title: ESalePhaseTitle.auction,
				state: ESaleStageState.Pending,
				startPrice: 0.8,
				quantity: 5000,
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
			if (this.presale.price === undefined || this.presale.left === undefined || this.root.home.isPresaleDateNotExpired || this.activePhase !== '1') return;
			const condition: any = Math.floor((Number((this.presale.price - 0.1).toFixed(2)) / 10) * 1000);
			if (index === condition) {
				//TODO: откоментить, когда все протестируется
				if (this.presale.left <= 0) {
					step.quantity = STEPS_CONFIG[this.activePhase][index].quantity;
					step.isActive = false;
					step.state = ESaleStageState.SoldOut;
					return;
				}
				step.isActive = true;
				step.state = ESaleStageState.Live;
				step.quantity = this.presale.left;
				if (!this.root.home.isPresaleDateNotExpired) {
					this.currentSale = step;
					this.currentSale.isSoon = false;
				}
				return;
			} else if (index < condition) {
				step.quantity = STEPS_CONFIG[this.activePhase][index].quantity;
				step.isActive = false;
				step.state = ESaleStageState.SoldOut;
				return;
			} else {
				step.title = '';
				step.isActive = index - 1 === condition && this.presale.left <= 0 ? true : false;
				step.state = ESaleStageState.Pending;
				if (!this.root.home.isPresaleDateNotExpired && step.isActive) {
					this.currentSale = {...step};
					this.currentSale.state  = ESaleStageState.Live;
					this.currentSale.isSoon = true;
				}
				return;
			}
		});
		if (this.activePhaseSteps[this.activePhaseSteps.length - 1].state === ESaleStageState.SoldOut) {
			this.phases['1'].state = ESaleStageState.SoldOut;
			this.phases['2'].state = ESaleStageState.Live;
			this.activePhase = '2';
			this.phase2steps[0].isActive = true;
			this.currentSale = this.phase2steps[0];
		}
	};

	isMoreThanOne = (itemsAmount: number) => itemsAmount > 1;

	public getPresales = async () => {
		if (this.isFirstLoading) {
			this.presaleLoadingStatus = EAsyncState.PENDING;
			this.isFirstLoading = false;
		}

		try {
			const itemsSupply = await apiController.getSupply();

			const presale = itemsSupply.marketState.presale;

			const presaleFormatted: any = {};

			presaleFormatted.price = Number(convertWeiToEth(presale.price));
			presaleFormatted.total = Number(presale.count);
			presaleFormatted.sold = Number(presale.reserved);
			presaleFormatted.left = Number(presale.count) - Number(presale.reserved);

			this.presale = presaleFormatted;

			this.setFinals();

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
				revenue: `${ethPrice * itemsAmount}`,
				currency: 'USD',
				transactionProducts: [
					{
						id: results.transactionIndex,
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
			
			if (this.currentSale.isSoon) {
				this.root.toast.makeToast(
					this.presale.price === 0.19 ? 'There are no Novatars left in this sales round, stay tuned to get your Novatar in the next round coming soon!' : 'There are no Novatars left in this sales phase, stay tuned to get your Novatar in the next round!',
					'warning'
				);
				return;
			}

			if (this.presale.left < 1) {
				this.root.toast.makeToast(
					this.presale.price === 0.19 ? 'There are no Novatars left in this sales round, stay tuned to get your Novatar in the next round coming soon!' : 'There are no Novatars left in this sales phase, stay tuned to get your Novatar in the next round!',
					'warning'
				);
				return;
			}

			if (this.presale.left < itemsCount) {
				this.root.toast.makeToast(
					'We are sorry, there are not enough Novatars left, please try a lower quantity!',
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
