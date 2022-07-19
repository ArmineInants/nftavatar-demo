import { makeAutoObservable, reaction } from 'mobx';

import { controller, RootController } from '../RootController';
import { web3Controller } from '../Web3Controller';
import { apiController } from '../ApiController';

import { convertWeiToEth } from 'utils/web3';
import { handleWeb3Error } from 'utils/handleWeb3Error';

import { ERoute } from 'enum/route';
import { EAsyncState } from 'enum/async';

import { PUBLICSALE_AMOUNTS } from 'constants/constants';
import { commonNetworkError } from 'utils/errorHandler';

export enum ESaleStageState {
	Pending,
	Live,
	SoldOut,
}


interface IPublicSale {
	left: number | undefined;
	price: number | undefined;
	sold: number | undefined;
	total: number | undefined;
	growUpTime: number;
	priceOfGrowingUp: number | undefined;
}

interface IUserReservedItems {
	count: number;
	isLocked: boolean;
}

export interface ICurrentSale {
	state: ESaleStageState;
	price: number;
	quantity: number;
	isActive?: boolean;
	title?: string;
	isSoon?: boolean;
}

export class PublicSaleController {
	root: RootController;
	publicsale: IPublicSale;
	userReservedItems: IUserReservedItems;
	userAvailablesToBuyCount: number;
	reservationPending: {
		itemsSnapshot: number | null;
		pending: boolean;
	};

	pendingTimeout: any = null;
	refreshInterval: any = null;
	currentSale: ICurrentSale;

	publicsaleLoadingStatus: EAsyncState = EAsyncState.IDLE;
	isFirstLoading = true;

	constructor(root: RootController) {
		this.root = root;

		this.publicsale = {
			price: 0.1,
			total: 25000,
			left: 10000,
			sold: 0,
			growUpTime: 0,
			priceOfGrowingUp: 0,
		};
		this.userReservedItems = {
			count: 0,
			isLocked: false,
		};
		this.userAvailablesToBuyCount = 5;
		this.reservationPending = {
			pending: false,
			itemsSnapshot: null,
		};
		this.currentSale = {
			state: ESaleStageState.Pending,
			price: 0.11,
			quantity: 25000,
			isActive: true,
		};

		reaction(
			() => [this.publicsale],
			() => {
				this.setFinals();
			}
		);

		makeAutoObservable(this);
	}

	setFinals = () => {
		if (!this.root.home.isPublicsaleDateNotExpired) {
			this.currentSale.state = this.publicsale.left ? ESaleStageState.Live : ESaleStageState.SoldOut;
			this.currentSale.price = this.publicsale.price || 0;
		}
	};

	isMoreThanOne = (itemsAmount: number) => itemsAmount > 1;

	public getPublicsales = async () => {
		if (this.isFirstLoading) {
			this.publicsaleLoadingStatus = EAsyncState.PENDING;
			this.isFirstLoading = false;
		}

		try {
			const itemsSupply = await apiController.getSupply();
			const market = itemsSupply.marketState;
			const publicsale = market.publicSale;

			const publicsaleFormatted: any = {};

			publicsaleFormatted.price = Number(convertWeiToEth(publicsale.price));
			publicsaleFormatted.reserved = Number(market.totalReserved);
			publicsaleFormatted.sold = Number(market.totalSold);
			publicsaleFormatted.claimed = Number(market.totalClaimed);
			publicsaleFormatted.growUpTime = Number(publicsale.growUpTime);
			publicsaleFormatted.priceOfGrowingUp = Number(publicsale.priceOfGrowingUp);
			publicsaleFormatted.left = 25000 - Number(market.totalSold) - Number(market.totalReserved);

			this.publicsale = publicsaleFormatted;

			this.setFinals();

			this.publicsaleLoadingStatus = EAsyncState.IDLE;
		} catch (e) {
			this.publicsaleLoadingStatus = EAsyncState.ERROR;
			commonNetworkError(e);
		}
	};

	onArrive = async () => {
		this.isFirstLoading = true;
		if (!this.root.home.isPublicsaleDateNotExpired) {
			await this.getPublicsales();
			this.refreshInterval = setInterval(async () => {
				await this.getPublicsales();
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

			this.userAvailablesToBuyCount = PUBLICSALE_AMOUNTS - itemsUserSupply.state.reserved;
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
			const currentPrice = await web3Controller.getPublicPrice();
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

	public claim = async (count: number) => {
		try {
			const { walletId } = controller.currentUser;
			if (walletId) {
				await web3Controller.mintAvatars(walletId, count);
			}
		} catch (e) {
			handleWeb3Error(e);
		}
	};

	public growUp = async (tokenId: number) => {
		try {
			if (tokenId) {
				await web3Controller.growUp(String(tokenId), 1);
			}
		} catch (e) {
			handleWeb3Error(e);
		}
	};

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
				await this.root.home.publicSaleController.refresh();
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

		if (this.root.home.isPublicsaleDateNotExpired) {
			this.root.toast.makeToast('Reservation has not started', 'error');
			return;
		}

		if (this.publicsale.left === undefined) return;

		const { walletId } = this.root.currentUser;
		if (walletId) {
			await this.getPublicsales();
			
			if (this.publicsale.left < 1) {
				this.root.toast.makeToast(
					'There are no Novatars left in this sales phase, stay tuned to get your Novatar in the next round!',
					'warning'
				);
				return;
			}

			if (this.publicsale.left < itemsCount) {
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
