import { RootController } from 'controllers/RootController';
import { IDragon } from 'interfaces/Dragon';
import { EAsyncState } from 'enum/async';
import { makeAutoObservable, reaction } from 'mobx';
import { apiController } from 'controllers/ApiController';
import { langService } from 'services/LangService';
import { ERoute } from 'enum/route';
import { EDragonStatus } from 'enum/DragonStatus';
import { web3Controller } from 'controllers/Web3Controller';
import { commonNetworkError } from 'utils/errorHandler';

export class DragonArenaController {
	root: RootController;
	dragon?: IDragon;
	transactionFee = 0;
	transactionState: EAsyncState = EAsyncState.IDLE;
	transactionResult: any = null;

	pageTitle = '';
	pageButtonText = '';
	buttonAction = (): void => {
		return;
	};

	constructor(root: RootController) {
		this.root = root;

		makeAutoObservable(this);

		reaction(
			() => [this.dragon],
			async () => {
				if (this.dragon) {
					this.reset();
					await this.getPageTextsAndActions();
					if (this.dragon?.status === EDragonStatus.InArena) {
						await this.getRemoveFromArenaCost();
					} else {
						await this.getPutToArenaCost();
					}
				}
			}
		);
	}

	private getPageTextsAndActions = () => {
		if (this.dragon?.status === EDragonStatus.InArena) {
			this.pageTitle = langService.getTranslationByPath(
				'arena',
				'dragon',
				'removeFromArena',
				'title'
			);
			this.pageButtonText = langService.getTranslationByPath(
				'arena',
				'dragon',
				'removeFromArena',
				'confirmButton'
			);
			this.buttonAction = this.removeFromArena;
		} else {
			this.pageTitle = langService.getTranslationByPath(
				'arena',
				'dragon',
				'putToArena',
				'title'
			);
			this.pageButtonText = langService.getTranslationByPath(
				'arena',
				'dragon',
				'putToArena',
				'confirmButton'
			);
			this.buttonAction = this.putToArena;
		}
	};

	loadDragon = async (dragonId: string): Promise<void> => {
		try {
			const dragon: any = await apiController.getDragonSelf(dragonId);
			if (!dragon) {
				throw new Error('Dragon not found');
			}
			this.dragon = dragon.data.result;
		} catch (e) {
			commonNetworkError(e);
		}
	};

	getPutToArenaCost = async (): Promise<void> => {
		if (!this.dragon) return;
		if (!this.dragon.id) return;
		try {
			const estimatedTransactionFee = await web3Controller.getPushDragonToArenaTransactionFee(
				this.dragon.id
			);
			this.transactionFee = Number(estimatedTransactionFee);
		} catch (e) {
			commonNetworkError(e);
		}
	};

	getRemoveFromArenaCost = async (): Promise<void> => {
		if (!this.dragon) return;
		if (!this.dragon.id) return;

		try {
			const estimatedTransactionFee = await web3Controller.getBackFromArenaTransactionFee(
				this.dragon.id
			);
			this.transactionFee = Number(estimatedTransactionFee);
		} catch (e) {
			commonNetworkError(e);
			console.error(e);
		}
	};

	putToArena = async (): Promise<void> => {
		try {
			if (!this.dragon) return;
			this.transactionState = EAsyncState.PENDING;
			const transactionResult = await web3Controller.pushDragonToArena(this.dragon.id);
			this.transactionState = EAsyncState.SUCCESS;
			this.transactionResult = transactionResult;
			this.root.router.changePage(ERoute.Arena);
		} catch (e) {
			console.error(e);
			this.transactionState = EAsyncState.ERROR;
		}
	};

	removeFromArena = async (): Promise<void> => {
		try {
			if (!this.dragon) return;
			if (!this.dragon) return;
			//TODO: Этот метод тоже переделать, когда будет контрак на выставление на арену
			this.transactionState = EAsyncState.PENDING;
			const transactionResult = await web3Controller.getBackFromArena(this.dragon.id);
			this.transactionState = EAsyncState.SUCCESS;
			this.transactionResult = transactionResult;
			this.root.router.changePage(ERoute.Arena);
		} catch (e) {
			console.error(e);
			this.transactionState = EAsyncState.ERROR;
		}
	};

	isUsersDragon = (): boolean => {
		const user = this.root.currentUser;
		return user.walletId?.toUpperCase() === this.dragon?.owner?.id?.toUpperCase();
	};

	checkDragonStatus = (): void => {
		if (
			this.dragon?.status === EDragonStatus.None ||
			this.dragon?.status === EDragonStatus.InArena
		) {
			return;
		} else {
			console.info(this.dragon?.status);
			this.root.router.changePage(ERoute.Main);
		}
	};

	reset = (): void => {
		this.pageTitle = '';
		this.pageButtonText = '';
		this.buttonAction = () => {
			return;
		};
		this.transactionFee = 0;
	};
}
