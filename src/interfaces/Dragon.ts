import { EDragonStatus } from 'enum/DragonStatus';
import { IActiveBattleRequestProps } from 'interfaces/Battle';

export enum EDragonListType {
	DEFAULT = 'DEFAULT',
	MARKETPLACE = 'MARKETPLACE',
	WAITING_DRAGONS = 'WAITING_DRAGONS',
	ARENA_PICK_DRAGONS = 'ARENA_PICK_DRAGONS',
	MARKETPLACE_EGGS = 'MARKETPLACE_EGGS',
}

export enum EDragonType {
	Common = 'Common',
	Rare = 'Rare',
	Epic = 'Epic',
	Legendary = 'Legendary',
}

export enum EAttributeType {
	Common = 'Common',
	Rare = 'Rare',
	Epic = 'Epic',
	Legendary = 'Legendary',
}

export interface IDragonAttributes {
	0: number[];
	1: number[];
	2: number[];
	3: number[];
	4: number[];
	5: number[];
	6: number[];
	7: number[];
	8: number[];
	9: number[];
	10: number[];
	11: number[];
	12: number[];
	13: number[];
	14: number[];

	15: number[];
	16: number[];
	17: number[];
	18: number[];
	19: number[];

	20: number[];
	21: number[];
	22: number[];
	23: number[];
	24: number[];
}

export interface IDragonPrice {
	min: number;
	max: number;
	currentRange: {
		min: number;
		max: number;
	};
}

export interface IDragonBattlesWon {
	min: number;
	max: number;
	currentRange: {
		min: number;
		max: number;
	};
}

export interface IDragon {
	id: string;
	name: string;
	image: string;
	biography: string;
	battleWinsAmount: number;
	battleAmount: number;
	totalEarned: number;
	totalBreed: number;
	owner?: IDragonOwner;
	price?: string;
	priceSettings?: {
		priceChange_period: string;
		startingPrice: string;
		finalPrice: string;
		timestampAddedAt: string;
	};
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
}

export interface IDragonOwner {
	id: string;
	avatarId: number | null;
	nickname: string;
}

export enum EMarketplaceType {
	SIRING = 'SIRING',
	SELLING = 'SELLING',
}

export enum EDragonSort {
	PRICE = 'Price',
	TYPE = 'Type',
	LIKES = 'Likes',
	WON = 'Wins',
}

export enum ESortDirection {
	ASC = 'ASC',
	DESC = 'DESC',
}

export interface IDragonListParams {
	search?: string;
	page?: number;
	from?: number;
	limit?: number;
	sortBy?: EDragonSort;
	sortDirection?: ESortDirection;
	owner?: string;
	notOwnedBy?: string;
	breedWith?: string;
	status?: EDragonStatus[];
	typeFilter?: EDragonType[];

	attr?: string;
	priceFrom?: string;
	priceTo?: string | null;
	winsFrom?: number;
	winsTo?: number | null;
	birthFrom?: number; //(timestamp)
	birthTo?: number; //(timestamp)

	dragonParentId?: string;
	currentUserId?: string;
}

export interface IDragonListHooks {
	onCardClick?: (dragonId: string) => void;
	onParamsChange?: (params: IDragonListParams) => void;
	onActionClick?: (dragonId: string, dragonStatus: EDragonStatus) => void;
	onActionHover?: (dragonId: string, dragonStatus: EDragonStatus) => void;
}

export enum EParamFilterType {
	typeAndAttributes = 'typeAndAttributes',
	price = 'price',
	status = 'status',
	wins = 'wins',
	birthday = 'birthday',
}

export interface ILastWrongFocusedGeneLevel {
	attribute: keyof IDragonAttributes;
	level: number;
	message: string;
}
