import { makeObservable, observable } from 'mobx';

import { EDragonType, IDragon, IDragonOwner } from 'interfaces/Dragon';
import { IActiveBattleRequestProps } from 'interfaces/Battle';

import { EDragonStatus } from 'enum/DragonStatus';
import { EAsyncState } from 'enum/async';

import { getDragonImage } from 'utils/getDragonImage';
import { handleWeb3Error } from 'utils/handleWeb3Error';

import { apiController } from 'controllers/ApiController';
import { web3Controller } from 'controllers/Web3Controller';

import { langService } from 'services/LangService';

import { BaseModel } from 'models/BaseModel';

import { dragonsLimit } from 'constants/layout';

import { genomeToGenesCount } from 'utils/genome';
import { convertWeiToEth } from 'utils/web3';
import { commonNetworkError } from 'utils/errorHandler';

export class Dragon extends BaseModel implements IDragon {
	name: string;
	image: string;
	biography: string;
	battleWinsAmount: number;
	battleAmount: number;
	totalEarned: number;
	totalBreed: number;
	owner?: IDragonOwner;
	price?: string;
	priceSettings?:
		| {
				priceChange_period: string;
				startingPrice: string;
				finalPrice: string;
				timestampAddedAt: string;
		  }
		| undefined;
	likes: number;
	isLiked: boolean;
	type: EDragonType;
	status: EDragonStatus;
	birthDate: number;
	genome: number[];
	genesCount: number;
	father?: IDragon;
	mother?: IDragon;
	children: IDragon[];
	isLockedByTransaction: boolean;
	requests?: IActiveBattleRequestProps[];

	transactionState: EAsyncState = EAsyncState.IDLE;
	transactionResult: any = null;

	informIfLocked = (): boolean => {
		if (this.isLockedByTransaction) {
			this.root.toast.makeToast('Dragon locked by transaction', 'error');

			return true;
		}

		return false;
	};

	constructor(dragonId: string) {
		super(dragonId);

		this.name = '';
		this.image = '';
		this.biography = '';
		this.type = EDragonType.Common;
		this.battleAmount = 0;
		this.battleWinsAmount = 0;
		this.totalEarned = 0;
		this.totalBreed = 0;
		this.likes = 0;
		this.isLiked = false;
		this.status = EDragonStatus.None;
		this.birthDate = 0;
		this.genome = [];
		this.genesCount = 0;
		this.children = [];
		this.isLockedByTransaction = false;

		makeObservable(this, {
			id: observable,
			name: observable,
			owner: observable,
			image: observable,
			biography: observable,
			birthDate: observable,
			type: observable,
			status: observable,
			battleAmount: observable,
			battleWinsAmount: observable,
			totalEarned: observable,
			totalBreed: observable,
			likes: observable,
			isLiked: observable,
			isLockedByTransaction: observable,
			father: observable,
			mother: observable,
			children: observable,
			genome: observable,
			price: observable,
			priceSettings: observable,
			transactionState: observable,
			transactionResult: observable,
		});
	}

	init = ({
		name,
		owner,
		biography,
		birthDate,
		status,
		battleAmount,
		battleWinsAmount,
		totalEarned,
		totalBreed,
		likes,
		isLiked,
		isLockedByTransaction,
		genome,
		type,
		father,
		mother,
		children,
		price,
		priceSettings,
	}: IDragon) => {
		this.name = name;
		this.owner = owner;
		this.image = getDragonImage(this.id);
		this.biography = biography;
		this.birthDate = birthDate * 1000;
		this.status = status;
		this.battleAmount = battleAmount;
		this.battleWinsAmount = battleWinsAmount;
		this.totalEarned = totalEarned;
		this.totalBreed = totalBreed;
		this.likes = likes;
		this.isLiked = isLiked;
		this.isLockedByTransaction = isLockedByTransaction;
		this.genome = genome;
		this.type = type;
		this.father = father;
		if (this.father) {
			this.father.genesCount = genomeToGenesCount(this.father.genome);
		}
		this.mother = mother;
		if (this.mother) {
			this.mother.genesCount = genomeToGenesCount(this.mother.genome);
		}
		this.children = children;
		this.price = price;
		this.priceSettings = priceSettings;
		this.genesCount = genomeToGenesCount(genome);
		this.isLoaded = true;
	};

	load = async (): Promise<boolean> => {
		try {
			const dragon: any = await apiController.getDragonSelf(this.id);

			if (!dragon) {
				return false;
			}

			this.init(dragon.data.result);
			await this.updatePrice();
			return true;
		} catch (e) {
			return false;
		}
	};

	isUsersDragon = (): boolean => {
		const user = this.root.currentUser;

		return (
			user.walletId?.toUpperCase() === this.owner?.id?.toUpperCase() &&
			!user.isBlocked &&
			user.isRegistered()
		);
	};

	setName = async (name: string): Promise<void> => {
		if (!this.id || !this.root.currentUser.walletId) return;

		const dragon = await apiController.setDragonName(this.id, name);

		if (!dragon) return;

		this.init(dragon.data.result);
	};

	setBiography = async (bio: string): Promise<void> => {
		if (!this.id || !this.root.currentUser.walletId) return;

		const dragon = await apiController.setDragonBiography(this.id, bio);

		if (!dragon) return;

		this.init(dragon.data.result);
	};

	setLike = async (): Promise<void> => {
		const { checkAndTriggerAuth, walletId } = this.root.currentUser;

		const isAuthOk = await checkAndTriggerAuth(
			langService.getTranslationByPath('errors', 'authForLikeDragon')
		);

		if (!isAuthOk || !walletId || !this.id) return;
		try {
			const result = await apiController.setDragonLikeOrDislike(this.id, walletId);
			if (!!result) {
				this.isLiked = result?.isLiked;
				this.likes = result.likes;
			}
		} catch (e) {
			commonNetworkError(e);
		}
	};

	putToArena = async (): Promise<boolean> => {
		const isBlocked = this.root.currentUser.informIfBlocked();
		const isLocked = this.informIfLocked();

		return !(isBlocked || isLocked);

		// await apiController.putDragonToArena(this.id);
		// await this.load(this.id);
		// this.closeArenaModal();

		// this.root.toast.makeToast(
		// 	langService.getTranslationByPath('notifications', 'dragonToArenaSuccess')
		// );
	};

	withDrawFromArena = async (): Promise<boolean> => {
		const isBlocked = this.root.currentUser.informIfBlocked();
		const isLocked = this.informIfLocked();

		return !(isBlocked || isLocked);

		// await apiController.withdrawDragonFromArena(this.id);
		// await this.load(this.id);
		// this.closeArenaModal();
		//
		// this.root.toast.makeToast(
		// 	langService.getTranslationByPath('notifications', 'dragonFromArenaSuccess')
		// );
	};

	findAPair = async (): Promise<boolean> => {
		const breedDragonId = await this.root.dragonInventory.pickDragon({
			paramsOverride: {
				owner: this.owner?.id,
				breedWith: this.id,
				status: [EDragonStatus.None],
				limit: dragonsLimit,
				search: '',
				typeFilter: [],
				page: 1,
			},
			modalOptions: {
				switch: 'user',
				title: langService.getTranslationByPath('dragon', 'findAPair', 'title'),
				description: langService.getTranslationByPath('dragon', 'findAPair', 'description'),
				isGoalVisible: false,
				isBirthdayVisible: false,
				isBattlesWonVisible: false,
			},
		});

		await this.root.breedDragon.loadMyDragon(this.id);

		await this.root.breedDragon.loadBreedDragon(breedDragonId);

		return true;
	};

	selectMyBreedDragon = async (): Promise<boolean> => {
		await this.selectBreedDragon();

		await this.root.breedDragon.myDragonPick();

		return true;
	};

	selectBreedDragon = async (): Promise<boolean> => {
		const isLocked = this.informIfLocked();

		if (isLocked) return false;

		await this.root.breedDragon.loadBreedDragon(this.id);

		return true;
	};

	selectArenaDragon = async (): Promise<boolean> => {
		const isLocked = this.informIfLocked();

		if (isLocked) {
			return false;
		}

		await this.root.battleRequests.loadDragon(this.id);

		return true;
	};

	buyDragon = async (): Promise<void> => {
		const isLocked = this.informIfLocked();

		if (isLocked) {
			return;
		}

		if (!this.root.currentUser.walletId) {
			this.root.toast.makeToast(
				langService.getTranslationByPath('errors', 'authorizationBuyRequired'),
				'error'
			);
			await this.root.gameStartHandler();

			return;
		}

		try {
			this.transactionState = EAsyncState.PENDING;

			const currentDragonPriceWei = await web3Controller.salePriceOf(this.id);

			this.price = convertWeiToEth(currentDragonPriceWei);

			const transactionResult = await web3Controller.buyDragon(this.id);

			this.transactionState = EAsyncState.SUCCESS;
			this.transactionResult = transactionResult;

			this.status = EDragonStatus.None;

			this.root.toast.makeToast(
				langService.getTranslationText(
					(path) => path('notifications', 'buyDragonSuccess'),
					(t) => t('' + this.id)
				)
			);
		} catch (e) {
			this.transactionState = EAsyncState.ERROR;

			handleWeb3Error(e);
		}
	};

	updatePrice = async () => {
		switch (this.status) {
			case EDragonStatus.Selling: {
				const currentDragonPriceWei = await web3Controller.salePriceOf(this.id);
				this.price = convertWeiToEth(currentDragonPriceWei);
				break;
			}
			case EDragonStatus.Siring: {
				const currentDragonPriceWei = await web3Controller.breedPriceOf(this.id);
				this.price = convertWeiToEth(currentDragonPriceWei);
				break;
			}
		}
	};
}
