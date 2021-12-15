import { makeAutoObservable, reaction } from 'mobx';

import { RootController } from 'controllers/RootController';
import { SellDragonFormController } from 'controllers/sellDragon/form/SellDragonFormController';
import { EAsyncState } from 'enum/async';
import { web3Controller } from 'controllers/Web3Controller';
import { EDragonStatus } from 'enum/DragonStatus';
import { langService } from 'services/LangService';
import { ERoute } from 'enum/route';
import { getReplacedUrlById } from 'utils/url';
import { handleWeb3Error } from 'utils/handleWeb3Error';

export class SellDragonController {
	root: RootController;
	form: SellDragonFormController;
	startPrice = '0.001';
	endPrice = '0.001';
	currentPrice = this.startPrice;
	duration = '1';
	leftDuration = this.duration;
	transactionState: EAsyncState = EAsyncState.IDLE;
	transactionResult: any = null;

	dragonId?: string;

	constructor(root: RootController) {
		this.root = root;
		this.form = new SellDragonFormController({
			startPrice: this.startPrice,
			endPrice: this.endPrice,
			duration: this.duration,
		});

		makeAutoObservable(this);

		reaction(
			() => [this.form.draftStartPrice, this.form.draftEndPrice, this.form.draftDuration],
			() => {
				this.setStartPrice();
				this.setEndPrice();
				this.setDuration();
			}
		);
	}

	changePageIfNotUsersDragon = (): void => {
		if (!this.dragonId) {
			return;
		}

		const dragon = this.root.getDragonFromStore(this.dragonId);

		if (!dragon?.isUsersDragon() || this.root.currentUser.isBlocked) {
			this.root.router.changePage(ERoute.Main);
		}
	};

	checkDragonStatus = (): void => {
		if (!this.dragonId) {
			return;
		}

		const dragon = this.root.getDragonFromStore(this.dragonId);

		if (!(dragon?.status === EDragonStatus.None)) {
			this.root.router.changePage(ERoute.Main);
		}
	};

	setStartPrice = (): void => {
		this.startPrice = this.form.draftStartPrice;
	};

	setEndPrice = (): void => {
		this.endPrice = this.form.draftEndPrice;
	};

	setDuration = (): void => {
		this.duration = this.form.draftDuration;
	};

	putForSale = async (dragonId: string): Promise<void> => {
		if (this.root.currentUser.isBlocked) {
			this.root.toast.makeToast(
				langService.getTranslationByPath('user', 'yourAccountBlocked'),
				'error'
			);
			return;
		}

		try {
			this.transactionState = EAsyncState.PENDING;
			const transactionResult = await web3Controller.putForSale(dragonId, {
				startPrice: this.startPrice,
				endPrice: this.endPrice,
				period: Number(this.duration) * 24,
			});
			this.transactionState = EAsyncState.SUCCESS;
			this.transactionResult = transactionResult;

			const dragon = await this.root.getDragon(dragonId);

			if (!dragon) {
				return;
			}

			dragon.status = EDragonStatus.Selling;

			this.root.setDragonToStore(dragon);

			if (this.root.router.currentPage === getReplacedUrlById(ERoute.SellDragon, dragonId)) {
				this.root.router.changePage(ERoute.Marketplace);
			}
			this.root.toast.makeToast(
				langService.getTranslationText(
					(path) => path('notifications', 'setForSaleSuccess'),
					(t) => t('' + dragonId)
				)
			);
		} catch (e) {
			handleWeb3Error(e);
			this.transactionState = EAsyncState.ERROR;
		}
	};

	withdrawFromSale = async (dragonId: string): Promise<void> => {
		if (this.root.currentUser.isBlocked) {
			this.root.toast.makeToast(
				langService.getTranslationByPath('user', 'yourAccountBlocked'),
				'error'
			);
			return;
		}

		try {
			this.transactionState = EAsyncState.PENDING;
			const transactionResult = await web3Controller.withdrawFromSale(dragonId);
			this.transactionState = EAsyncState.SUCCESS;
			this.transactionResult = transactionResult;

			const dragon = await this.root.getDragon(dragonId);

			if (!dragon) {
				return;
			}

			dragon.status = EDragonStatus.None;
			dragon.isLockedByTransaction = true;

			this.root.setDragonToStore(dragon);

			this.root.toast.makeToast(
				langService.getTranslationText(
					(path) => path('notifications', 'removedFromSaleSuccess'),
					(t) => t('' + dragonId)
				)
			);
		} catch (e) {
			handleWeb3Error(e);
			this.transactionState = EAsyncState.ERROR;
		}
	};

	resetPageState = (): void => {
		this.transactionState = EAsyncState.IDLE;
		this.transactionResult = null;
	};
}
