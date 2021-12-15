import { makeAutoObservable, reaction } from 'mobx';

import { RootController } from 'controllers/RootController';
import { EAsyncState } from 'enum/async';
import { web3Controller } from 'controllers/Web3Controller';
import { EDragonType } from 'interfaces/Dragon';
import { EDragonStatus } from 'enum/DragonStatus';
import { langService } from 'services/LangService';
import { dragonsLimit } from 'constants/layout';
import { handleWeb3Error } from 'utils/handleWeb3Error';
import { getEntityUrl } from 'utils/url';
import { EEntityType } from 'enum/entity';
import { ERoute } from 'enum/route';
import { Dragon } from 'models/dragon/Dragon';
import { convertWeiToEth } from 'utils/web3';
import { commonNetworkError } from 'utils/errorHandler';

export class BreedDragonController {
	root: RootController;
	myDragon?: Dragon;
	breedDragon?: Dragon;
	birthingFee = 0;
	transactionFee = 0;
	transactionState: EAsyncState = EAsyncState.IDLE;
	transactionResult: any = null;

	constructor(root: RootController) {
		this.root = root;

		makeAutoObservable(this);

		reaction(
			() => [this.myDragon, this.breedDragon],
			async () => {
				if (this.myDragon && this.breedDragon) {
					this.resetFees();
					await this.getBreedingCost();
				}
			}
		);
	}

	get isDragonsPicked(): Boolean {
		return Boolean(
			this.myDragon && this.breedDragon && this.birthingFee && this.transactionFee
		);
	}

	loadMyDragon = async (dragonId: string): Promise<void> => {
		try {
			const drg = new Dragon(dragonId);
			const isLoaded = await drg.load();
			this.myDragon = drg;
			if (!isLoaded) {
				throw new Error('Dragon not found');
			}
		} catch (e) {
			commonNetworkError(e);
		}
	};

	loadBreedDragon = async (dragonId: string): Promise<void> => {
		try {
			const drg = new Dragon(dragonId);
			const isLoaded = await drg.load();
			this.breedDragon = drg;
			if (!isLoaded) {
				throw new Error('Dragon not found');
			}
		} catch (e) {
			commonNetworkError(e);
		}
	};

	myDragonPick = async (): Promise<void> => {
		if (this.root.currentUser.isBlocked) {
			this.root.toast.makeToast(
				langService.getTranslationByPath('user', 'yourAccountBlocked'),
				'error'
			);
			return;
		}

		try {
			if (!this.root.currentUser.walletId) return;
			const pickedDragonId = await this.root.dragonInventory.pickDragon({
				paramsOverride: {
					owner: this.root.currentUser.walletId,
					breedWith: this.breedDragon?.id,
					status: [EDragonStatus.None],
					typeFilter: [
						EDragonType.Common,
						EDragonType.Rare,
						EDragonType.Epic,
						EDragonType.Legendary,
					],
				},
				modalOptions: {
					isGoalVisible: false,
					isBirthdayVisible: false,
					isBattlesWonVisible: false,
					disabledTypeList: [EDragonType.Legendary],
				},
			});
			await this.loadMyDragon(pickedDragonId);
		} catch (err) {
			console.error(err);
		}
	};

	breedDragonPick = async (): Promise<void> => {
		if (this.root.currentUser.isBlocked) {
			this.root.toast.makeToast(
				langService.getTranslationByPath('user', 'yourAccountBlocked'),
				'error'
			);
			return;
		}

		try {
			if (!this.root.currentUser.walletId) return;
			const pickedDragonId = await this.root.dragonInventory.pickDragon({
				paramsOverride: {
					owner: this.root.currentUser.walletId,
					breedWith: this.myDragon?.id,
					status: [EDragonStatus.None],
					limit: dragonsLimit,
					search: '',
					typeFilter: [
						EDragonType.Common,
						EDragonType.Rare,
						EDragonType.Epic,
						EDragonType.Legendary,
					],
					page: 1,
				},
				modalOptions: {
					switch: 'user',
					title: langService.getTranslationByPath('breed', 'findBreedDragon', 'title'),
					description: langService.getTranslationByPath(
						'breed',
						'findBreedDragon',
						'description'
					),
					isGoalVisible: false,
					isBattlesWonVisible: false,
					isBirthdayVisible: false,
					disabledTypeList: [EDragonType.Legendary],
				},
			});
			await this.loadBreedDragon(pickedDragonId);
		} catch (err) {
			console.error(err);
		}
	};

	getBreedingCost = async (): Promise<void> => {
		if (!this.myDragon || !this.breedDragon) return;
		if (!this.myDragon.id || !this.breedDragon.id) return;
		try {
			const breedDragonCostInWei = await web3Controller.breedPriceOf(this.breedDragon.id);
			const platformPrice = await web3Controller.breedPlatformPrice(
				this.myDragon.id,
				this.breedDragon.id
			);
			this.birthingFee =
				Number(convertWeiToEth(platformPrice)) +
				Number(convertWeiToEth(breedDragonCostInWei));
			const estimatedTransactionFee = await web3Controller.getBreedEstimatedTransactionFee(
				this.myDragon.id,
				this.breedDragon.id
			);
			this.transactionFee = Number(estimatedTransactionFee);
		} catch (e) {
			this.resetFees();
			this.root.toast.makeToast(
				langService.getTranslationByPath('breeding', 'error', 'wrongDragons'),
				'error'
			);
			console.error(e);
		}
	};

	breedDragons = async (): Promise<void> => {
		this.transactionState = EAsyncState.PENDING;
		if (!this.myDragon || !this.breedDragon) return;
		if (!this.myDragon.id || !this.breedDragon.id) return;

		try {
			await this.loadMyDragon(this.myDragon.id);
			await this.loadBreedDragon(this.breedDragon.id);
			if (this.myDragon.isLockedByTransaction || this.breedDragon.isLockedByTransaction)
				throw langService.getTranslationByPath('error', 'breed', 'dragonLock');
		} catch (e) {
			this.root.toast.makeToast(e, 'error');
			this.transactionState = EAsyncState.IDLE;
			return;
		}

		await this.getBreedingCost();

		try {
			const transactionResult = await web3Controller.breed(
				this.myDragon.id,
				this.breedDragon.id
			);
			this.transactionState = EAsyncState.SUCCESS;
			this.transactionResult = transactionResult;

			if (this.root.router.currentPage === ERoute.BreedDragon && transactionResult) {
				this.root.router.changePage(
					getEntityUrl(EEntityType.USER, this.root.currentUser.walletId || '')
				);
			}
		} catch (e) {
			this.transactionState = EAsyncState.ERROR;
			handleWeb3Error(e);
		}
	};

	resetFees = (): void => {
		this.birthingFee = 0;
		this.transactionFee = 0;
	};

	reset = (): void => {
		this.myDragon = undefined;
		this.breedDragon = undefined;
		this.birthingFee = 0;
		this.transactionFee = 0;
	};
}
