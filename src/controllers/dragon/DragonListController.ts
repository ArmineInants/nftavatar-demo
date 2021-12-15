import {
	EAttributeType,
	EDragonSort,
	EDragonType,
	EParamFilterType,
	ESortDirection,
	IDragon,
	IDragonAttributes,
	IDragonListHooks,
	IDragonListParams,
	ILastWrongFocusedGeneLevel,
} from 'interfaces/Dragon';
import { RootController } from 'controllers/RootController';
import { EAsyncState } from 'enum/async';
import { apiController } from 'controllers/ApiController';
import { computed, makeObservable, observable } from 'mobx';
import { dragonsLimit } from 'constants/layout';
import { concat, debounce, identity, isUndefined, map } from 'lodash';
import { EDragonStatus } from 'enum/DragonStatus';
import { EDragonFilterType, EDragonListMode } from 'enum/dragonList';
import { langService } from 'services/LangService';
import { ERoute } from 'enum/route';
import { accordionsStateDefault, attributesDefault, maxSelectedItems } from 'constants/dragonList';
import {
	attrDefault,
	attrSeparator,
	dragonXAttributes,
	dragonYAttributes,
	dragonZAttributes,
} from 'constants/dragon';
import { hasAll } from 'utils/array';
import { isMobileWidth } from 'utils/responsive';
import { getReplacedUrlById } from 'utils/url';
import { formatDateToSec, removeHoursMinSec } from 'utils/formatDate';

import { Dragon } from 'models/dragon/Dragon';
import { Egg } from 'models/egg/Egg';
import { IEgg } from 'interfaces/Egg';
import { commonNetworkError } from 'utils/errorHandler';

const defaultParams: IDragonListParams = {
	page: 1,
	from: 0,
	limit: dragonsLimit,
	sortBy: EDragonSort.PRICE,
	sortDirection: ESortDirection.ASC,
	search: '',
	typeFilter: [],
	status: [],

	attr: attrDefault,
	priceFrom: '0',
	priceTo: null,
	winsFrom: 0,
	winsTo: null,
	birthFrom: 0, //(timestamp)
	birthTo: 0, //(timestamp)

	breedWith: '',
};

export class DragonListController {
	root: RootController;
	itemIds: string[] = [];
	total = 0;
	state: EAsyncState = EAsyncState.PENDING;
	listMode: EDragonListMode = EDragonListMode.EGGS;
	priceRange: {
		min: number;
		max: number;
	} | null = null;
	winsRange: {
		min: number;
		max: number;
	} | null = null;

	draftAttributes: IDragonAttributes = attributesDefault;
	lastWrongFocusedGeneLevel: ILastWrongFocusedGeneLevel | null = null;
	wrongFocusGeneLevelMessage = '';
	accordionsState = accordionsStateDefault;

	goalFilterOtherValues: EDragonStatus[] = [EDragonStatus.None, EDragonStatus.InArena];

	dragonListUpdateInterval: ReturnType<typeof setInterval> | null = null;
	renderedItems = new Set<number>();
	openedFilter: EDragonFilterType | null = null;
	initialParams: IDragonListParams = defaultParams;
	params: IDragonListParams = defaultParams;
	draftParams: IDragonListParams = defaultParams;
	isMobileFiltersOpened = false;
	isHaveBreedCard = false;
	isFirstLoad = false;
	onParamsChange?: (params: IDragonListParams) => void;
	onCardClick?: (dragonId: string) => void;
	onActionClick?: (dragonId: string, dragonStatus: EDragonStatus) => void;
	onActionHover?: (dragonId: string, dragonStatus: EDragonStatus) => void;

	constructor({
		root,
		params,
		hooks,
		goalFilterOtherValues,
	}: {
		root: RootController;
		params?: IDragonListParams;
		hooks?: IDragonListHooks;
		goalFilterOtherValues?: EDragonStatus[];
	}) {
		this.root = root;
		if (params) {
			this.initialParams = params;
			this.params = params;
			this.draftParams = params;
		}
		if (hooks?.onCardClick) {
			this.onCardClick = hooks.onCardClick;
		}
		if (hooks?.onParamsChange) {
			this.onParamsChange = hooks.onParamsChange;
		}
		if (hooks?.onActionClick) {
			this.onActionClick = hooks.onActionClick;
		} else {
			this.onActionClick = this.onCardActionClick;
		}

		if (hooks?.onActionHover) {
			this.onActionHover = hooks.onActionHover;
		} else {
			this.onActionHover = this.onCardActionHover;
		}

		if (goalFilterOtherValues) this.goalFilterOtherValues = goalFilterOtherValues;

		makeObservable(this, {
			itemIds: observable,
			dragons: false,
			eggs: false,
			params: observable,
			draftParams: observable,
			state: observable,
			total: observable,
			openedFilter: observable,
			isMobileFiltersOpened: observable,
			isFirstLoad: observable,
			priceRange: observable,
			winsRange: observable,
			draftAttributes: observable,
			lastWrongFocusedGeneLevel: observable,
			accordionsState: observable,
			isRulesCorrect: computed,
		});
	}

	toggleOpenedFilter = (toogleFilterType: EDragonFilterType | null): void => {
		if (isMobileWidth()) return;
		if (toogleFilterType === null) this.openedFilter = null;

		this.openedFilter = this.openedFilter === toogleFilterType ? null : toogleFilterType;
	};

	toggleOpenMobileFilters = (toggleStatus?: boolean): void => {
		if (isUndefined(toggleStatus)) {
			this.isMobileFiltersOpened = !this.isMobileFiltersOpened;
			return;
		}
		this.isMobileFiltersOpened = toggleStatus;
	};

	getTotalPages = (): number => {
		return Math.ceil(this.total / (this.params.limit || dragonsLimit));
	};

	getCountOfSelectedAttributes = (
		attribute: keyof IDragonAttributes | 'all' = 'all',
		selectType: 'draft' | 'clean' = 'draft'
	): number => {
		const localAttributes =
			selectType === 'draft'
				? this.draftAttributes
				: this.parseAttributes(this.params.attr ? this.params.attr : '');

		if (attribute === 'all') {
			let count = 0;

			const object: any = localAttributes;
			for (const key in object) {
				count += object[key].length;
			}
			return count;
		}

		return localAttributes[attribute].length;
	};

	public setAccordionState = (attribute: keyof IDragonAttributes, value: boolean): void => {
		this.accordionsState[attribute] = value;
	};

	isPossiblyChoosingLevels = (attributeType: EAttributeType): boolean => {
		if (attributeType === EAttributeType.Legendary) {
			return this.isSelectedDragonTypes([EDragonType.Legendary], true);
		}
		if (attributeType === EAttributeType.Epic) {
			return this.isSelectedDragonTypes([EDragonType.Epic, EDragonType.Legendary], true);
		}
		if (attributeType === EAttributeType.Rare) {
			return this.isSelectedDragonTypes(
				[EDragonType.Rare, EDragonType.Epic, EDragonType.Legendary],
				true
			);
		}
		return true;
	};

	getSelectedAttributes = (attribute: keyof IDragonAttributes): number[] => {
		return this.draftAttributes[attribute];
	};

	// Возвращает true если все элементы types входят в this.draftParams.typeFilter
	// Если any - true, то для возвращения методом true достаточно вхождения одного элемента из types в this.draftParams.typeFilter
	isSelectedDragonTypes = (types: EDragonType[], any = false): boolean => {
		if (!this.draftParams.typeFilter) return false;

		// TODOMAX перепиши в норм алгоритм
		if (any) {
			for (let i = 0; i < types.length; i++) {
				if (this.draftParams.typeFilter.includes(types[i])) return true;
			}
			return false;
		} else {
			return types.every((type) => this.draftParams.typeFilter?.includes(type));
		}
	};

	changeFilter = async (newType: EDragonType): Promise<void> => {
		if (!this.draftParams.typeFilter) {
			this.setDraftParams({ typeFilter: [newType] });
		} else {
			if (this.draftParams.typeFilter?.includes(newType)) {
				this.setDraftParams({
					typeFilter: this.draftParams.typeFilter?.filter((t) => t !== newType),
				});
			} else {
				this.draftParams.typeFilter = [...this.draftParams.typeFilter, newType];
			}
		}

		this.checkingForAbilityToSelectAttributes();

		// Если при переключении типа атрибуты выбраны неверно, то они сбросятся
		if (!this.isRulesCorrect) {
			this.draftAttributes = { ...attributesDefault };
		}
	};

	checkingForAbilityToSelectAttributes = (): void => {
		if (!this.isPossiblyChoosingLevels(EAttributeType.Legendary)) {
			this.draftAttributes[24] = [];
		}
		if (!this.isPossiblyChoosingLevels(EAttributeType.Epic)) {
			this.draftAttributes[19] = [];
			this.draftAttributes[20] = [];
			this.draftAttributes[21] = [];
			this.draftAttributes[22] = [];
			this.draftAttributes[23] = [];
		}
		if (!this.isPossiblyChoosingLevels(EAttributeType.Rare)) {
			this.draftAttributes[15] = [];
			this.draftAttributes[16] = [];
			this.draftAttributes[17] = [];
			this.draftAttributes[18] = [];
		}
	};

	stringifyDraftAttributes = (): string => {
		let result = '';
		const localAttributes: any = { ...this.draftAttributes };

		for (const key in localAttributes) {
			for (let i = 0; i < localAttributes[key].length; i++) {
				result += localAttributes[key][i].toString(16).toUpperCase();
			}
			result += attrSeparator;
		}

		result = result.slice(0, result.length - 1);
		return result;
	};

	// Если юзер изменит в урле attributes и сделает запрос, то мы не сможем распарсить то что в нем будет
	parseAttributes = (attr: string): IDragonAttributes => {
		try {
			const result: any = [];
			const attributes: string[] = attr.split(attrSeparator);

			if (
				attributes.length <
				concat(dragonXAttributes, dragonYAttributes, dragonZAttributes).length
			)
				throw new Error('Bad format of attr');

			for (let i = 0; i < attributes.length; i++) {
				result.push([]);
				for (let j = 0; j < attributes[i].length; j++) {
					result[i].push(parseInt(attributes[i][j], 16));
				}
			}
			return result;
		} catch (error) {
			return attributesDefault;
		}
	};

	changeGoal = async (newGoal: EDragonStatus): Promise<void> => {
		this.resetPagination();
		const newGoals = newGoal === EDragonStatus.None ? this.goalFilterOtherValues : [newGoal];

		if (!this.params.status) {
			this.setParams({ status: newGoals });
		} else {
			const isHasAll = hasAll(this.params.status, newGoals);
			if (isHasAll && this.params.status.length > newGoals.length) {
				this.setParams({
					status: this.params.status?.filter((t) => !newGoals.includes(t)),
				});
			} else if (!isHasAll) {
				this.setParams({
					status: Array.from(new Set([...this.params.status, ...newGoals])),
				});
			}
		}

		await this.load();
	};

	isAllAttributesEqualZero = (
		dragonTypeAttributes: Partial<keyof IDragonAttributes>[]
	): boolean => {
		for (let i = 0; i < dragonTypeAttributes.length; i++) {
			if (
				!(
					this.draftAttributes[dragonTypeAttributes[i]].length === 1 &&
					this.draftAttributes[dragonTypeAttributes[i]][0] === 0
				)
			) {
				return false;
			}
		}

		return true;
	};

	isAllAttributesNonZero = (
		dragonTypeAttributes: Partial<keyof IDragonAttributes>[]
	): boolean => {
		for (let i = 0; i < dragonTypeAttributes.length; i++) {
			if (
				!(
					this.draftAttributes[dragonTypeAttributes[i]].length &&
					!this.draftAttributes[dragonTypeAttributes[i]].includes(0)
				)
			) {
				return false;
			}
		}

		return true;
	};

	isAttributesContainsZero = (
		dragonTypeAttributes: Partial<keyof IDragonAttributes>[]
	): boolean => {
		for (let i = 0; i < dragonTypeAttributes.length; i++) {
			if (this.draftAttributes[dragonTypeAttributes[i]].includes(0)) return true;
		}

		return false;
	};

	// Проверка правил выбора уровней генов
	get isRulesCorrect(): boolean {
		// if (!this.draftParams.typeFilter) return false;

		if (this.isSelectedDragonTypes([EDragonType.Legendary], true)) {
			if (this.isAllAttributesEqualZero(dragonYAttributes)) {
				// Что-то в Y должно быть не нулем
				this.wrongFocusGeneLevelMessage = langService.getTranslationText(
					(path) => path('marketplace', 'attributes', 'nonZero'),
					(t) => t(EAttributeType.Epic)
				);
				return false;
			}

			if (this.isAllAttributesNonZero(dragonYAttributes)) {
				// Что-то в Y должно быть нулем
				this.wrongFocusGeneLevelMessage = langService.getTranslationText(
					(path) => path('marketplace', 'attributes', 'zero'),
					(t) => t(EAttributeType.Epic)
				);
				return false;
			}
		} else if (
			this.isSelectedDragonTypes(
				[EDragonType.Rare, EDragonType.Epic, EDragonType.Legendary],
				true
			)
		) {
			if (this.isAttributesContainsZero(dragonYAttributes)) {
				// Диапазон выбора Y от 1 до 15
				this.wrongFocusGeneLevelMessage = langService.getTranslationText(
					(path) => path('marketplace', 'attributes', 'range'),
					(t) => t(EAttributeType.Epic)
				);
				return false;
			}
		}

		if (this.isSelectedDragonTypes([EDragonType.Epic], true)) {
			if (this.isAllAttributesEqualZero(dragonZAttributes)) {
				// Что-то в Z должно быть не нулем
				this.wrongFocusGeneLevelMessage = langService.getTranslationText(
					(path) => path('marketplace', 'attributes', 'nonZero'),
					(t) => t(EAttributeType.Epic)
				);
				return false;
			}

			if (this.isAllAttributesNonZero(dragonZAttributes)) {
				// Что-то в Z должно быть нулем
				this.wrongFocusGeneLevelMessage = langService.getTranslationText(
					(path) => path('marketplace', 'attributes', 'zero'),
					(t) => t(EAttributeType.Legendary)
				);
				return false;
			}
		} else if (this.isSelectedDragonTypes([EDragonType.Legendary], true)) {
			if (this.isAttributesContainsZero(dragonZAttributes)) {
				// Диапазон выбора Z от 1 до 15
				this.wrongFocusGeneLevelMessage = langService.getTranslationText(
					(path) => path('marketplace', 'attributes', 'range'),
					(t) => t(EAttributeType.Legendary)
				);
				return false;
			}
		}

		return true;
	}

	resetLastWrongFocusedGeneLevel = (): void => {
		this.lastWrongFocusedGeneLevel = null;
	};

	changeAttributes = (
		attribute: keyof IDragonAttributes,
		level: number,
		isDisabled = false
	): void => {
		if (isDisabled) {
			this.lastWrongFocusedGeneLevel = {
				attribute: attribute,
				level: level,
				message: '',
			};

			return;
		}

		const indexOfLevel = this.draftAttributes[attribute].indexOf(level);

		if (indexOfLevel !== -1) {
			const removedElement = this.draftAttributes[attribute].splice(indexOfLevel, 1);
			if (!this.isRulesCorrect) {
				this.draftAttributes[attribute].push(removedElement[0]);
				this.lastWrongFocusedGeneLevel = {
					attribute: attribute,
					level: level,
					message: this.wrongFocusGeneLevelMessage,
				};
			}
		} else {
			if (this.getCountOfSelectedAttributes('all', 'draft') >= maxSelectedItems) {
				this.wrongFocusGeneLevelMessage = langService.getTranslationByPath(
					'marketplace',
					'attributes',
					'moreThen15'
				);
				this.lastWrongFocusedGeneLevel = {
					attribute: attribute,
					level: level,
					message: this.wrongFocusGeneLevelMessage,
				};
				return;
			}

			this.draftAttributes[attribute].push(level);
			if (!this.isRulesCorrect) {
				this.draftAttributes[attribute].pop();
				this.lastWrongFocusedGeneLevel = {
					attribute: attribute,
					level: level,
					message: this.wrongFocusGeneLevelMessage,
				};
			}
		}
	};

	changePrice = async (currentMin: number, currentMax: number): Promise<void> => {
		if (
			this.priceRange === null ||
			currentMin > this.priceRange.max ||
			currentMax < this.priceRange.min
		)
			return;

		this.setDraftParams({
			priceFrom: (currentMin < this.priceRange.min ? this.priceRange.min : currentMin) + '',
			priceTo: (currentMax > this.priceRange.max ? this.priceRange.max : currentMax) + '',
		});
	};

	changeWins = async (currentMin: number, currentMax: number): Promise<void> => {
		if (
			this.winsRange === null ||
			currentMin > this.winsRange.max ||
			currentMax < this.winsRange.min
		)
			return;

		this.setDraftParams({
			winsFrom: currentMin < this.winsRange.min ? this.winsRange.min : currentMin,
			winsTo: currentMax > this.winsRange.max ? this.winsRange.max : currentMax,
		});
	};

	changeBirthday = (birthdayFrom: Date, birthdayTo: Date): void => {
		// day - эта переменная нужна для того чтобы бекенд в поиске драконов по дате не делал конечным диапазоном день от birthTo.
		// Таким образом мы захватим в поиске весь день от birthTo

		// Например: если указать диазапазон от 15 до 20 числа,
		// то придут драконы от 15 (00:00) до 20 (00:00), т.е. не будет захвачен день 20го числа

		const day = 24 * 60 * 60 - 1;
		this.setDraftParams({
			birthFrom: formatDateToSec(removeHoursMinSec(birthdayFrom)),
			birthTo: formatDateToSec(removeHoursMinSec(birthdayTo)) + day,
		});
	};

	sortChange = async (newSort: EDragonSort): Promise<void> => {
		if (newSort === this.params.sortBy) {
			this.setParams({
				sortDirection:
					this.params.sortDirection === ESortDirection.DESC
						? ESortDirection.ASC
						: ESortDirection.DESC,
			});
		} else {
			this.setParams({ sortBy: newSort, sortDirection: ESortDirection.ASC });
		}
		await this.load();
	};

	changePage = async (newPage: number): Promise<void> => {
		window.scrollTo({ top: 0 });
		this.setParams({ page: newPage });
		await this.load();
	};

	loadMore = async (): Promise<void> => {
		this.params.page = (this.params.page || 1) + 1;
		await this.load({ isAppendMode: true, isForceLoad: true });
	};

	search = async (newSearch: string): Promise<void> => {
		this.setDraftParams({ search: newSearch });
		await this.searchDebounced();
	};

	breadSearch = async (myDragons: boolean): Promise<void> => {
		if (!this.root.currentUser.walletId) {
			return;
		}
		if (myDragons) {
			this.setParams({
				owner: this.root.currentUser.walletId,
				notOwnedBy: undefined,
				status: [EDragonStatus.None],
			});
		} else {
			this.setParams({
				owner: undefined,
				notOwnedBy: this.root.currentUser.walletId,
				status: [EDragonStatus.Siring],
			});
		}
		await this.load();
	};

	setParams = (newParams: Partial<IDragonListParams>, isNeedToHookParamsChange = true): void => {
		this.params = { ...this.params, ...newParams };
		this.setDraftParams(this.params);

		// Перехватчик изменения параметров опционален и можно мануально указать, что перехват не требуется
		if (this.onParamsChange && isNeedToHookParamsChange) {
			return this.onParamsChange(this.params);
		}
	};

	setDraftParams = (newParams: Partial<IDragonListParams>): void => {
		this.draftParams = { ...this.draftParams, ...newParams };
	};

	setIsHaveBreedCard = (value: boolean): void => {
		this.isHaveBreedCard = value;
	};

	getActualDragonsLimit = (params: IDragonListParams): number => {
		if (params.limit === undefined) return 0;

		if (this.isHaveBreedCard && params.limit && params.page === 1) return params.limit - 1;
		else return params.limit;
	};

	applyFilter = async (filterType?: EParamFilterType): Promise<void> => {
		switch (filterType) {
			case EParamFilterType.typeAndAttributes:
				this.resetPagination();
				if (this.listMode === EDragonListMode.DRAGONS) {
					this.setParams({
						typeFilter: this.draftParams['typeFilter'],
						attr: this.stringifyDraftAttributes(),
					});
				} else {
					this.setParams({
						typeFilter: this.draftParams['typeFilter'],
					});
				}
				break;
			case EParamFilterType.status:
				this.resetPagination();
				this.setParams({ status: this.draftParams['status'] });
				break;
			case EParamFilterType.birthday:
				this.resetPagination();
				this.setParams({
					birthFrom: this.draftParams.birthFrom,
					birthTo: this.draftParams.birthTo,
				});
				break;
			case EParamFilterType.price:
				this.resetPagination();
				this.setParams({
					priceFrom: this.draftParams['priceFrom'] || this.priceRange?.min + '',
					priceTo: this.draftParams['priceTo'] || this.priceRange?.max + '',
				});
				break;
			case EParamFilterType.wins:
				this.resetPagination();
				this.setParams({
					winsFrom: this.draftParams['winsFrom'] || this.winsRange?.min,
					winsTo: this.draftParams['winsTo'] || this.winsRange?.max,
				});
				break;
			default:
				this.resetPagination();
				this.removeRangeFiltersIfSetDefaultValue();
				this.setParams({
					...this.draftParams,
					attr: this.stringifyDraftAttributes(),
				});
		}
		this.openedFilter = null;
		this.isMobileFiltersOpened = false;
		await this.load();
	};

	private resetPagination = (): void => {
		this.params.from = defaultParams.from;
		this.params.page = defaultParams.page;

		this.draftParams.from = defaultParams.from;
		this.draftParams.page = defaultParams.page;
	};

	private removeRangeFiltersIfSetDefaultValue = (): void => {
		if (
			this.draftParams['priceTo'] === this.priceRange?.max + '' &&
			this.draftParams['priceFrom'] === this.priceRange?.min + ''
		) {
			delete this.draftParams.priceFrom;
			delete this.draftParams.priceTo;
			delete this.params.priceFrom;
			delete this.params.priceTo;
		}
		if (
			this.draftParams['winsTo'] === this.winsRange?.max &&
			this.draftParams['winsFrom'] === this.winsRange?.min
		) {
			delete this.draftParams.winsFrom;
			delete this.draftParams.winsTo;
			delete this.params.winsFrom;
			delete this.params.winsTo;
		}
	};

	resetParamsToInitial = (): void => {
		this.params = this.initialParams;
		this.draftParams = this.initialParams;
	};

	reset = async (filterType?: EParamFilterType): Promise<void> => {
		switch (filterType) {
			case EParamFilterType.typeAndAttributes:
				this.draftAttributes = attributesDefault;
				this.accordionsState = accordionsStateDefault;
				this.setParams({
					typeFilter: this.initialParams['typeFilter'],
					attr: this.initialParams['attr'],
				});
				break;
			case EParamFilterType.status:
				this.draftParams['status'] = this.initialParams['status'];
				this.setParams({ status: this.initialParams['status'] });
				break;
			case EParamFilterType.birthday:
				this.draftParams.birthFrom = this.initialParams.birthFrom;
				this.draftParams.birthTo = this.initialParams.birthTo;
				this.setParams({
					birthFrom: this.initialParams.birthFrom,
					birthTo: this.initialParams.birthTo,
				});
				break;
			case EParamFilterType.price:
				this.priceRange = null;
				this.setParams({
					priceFrom: this.initialParams['priceFrom'],
					priceTo: this.initialParams['priceTo'],
				});
				break;
			case EParamFilterType.wins:
				this.winsRange = null;
				this.setParams({
					winsFrom: this.initialParams['winsFrom'],
					winsTo: this.initialParams['winsTo'],
				});
				break;
			default:
				this.priceRange = null;
				this.winsRange = null;
				this.draftAttributes = attributesDefault;
				this.accordionsState = accordionsStateDefault;
				this.resetParamsToInitial();
				if (this.onParamsChange) this.onParamsChange(this.params);
		}
		this.openedFilter = null;
		this.isMobileFiltersOpened = false;
		await this.load();
	};

	onDragonLike = async (dragonId: string): Promise<void> => {
		const dragon = await this.root.getDragon(dragonId);
		if (!dragon) return;
		await dragon.setLike();
	};

	onCardActionHover = async (dragonId: string): Promise<void> => {
		const dragon = await this.root.getDragon(dragonId);
		if (!dragon) return;
		await Promise.all([dragon.updatePrice(), dragon.load()]);
	};

	onCardActionClick = async (dragonId: string, dragonStatus: EDragonStatus): Promise<void> => {
		const { walletId, isRegistered, isBlocked } = this.root.currentUser;

		if (!walletId || !isRegistered()) {
			if (dragonStatus === EDragonStatus.Selling) {
				this.root.toast.makeToast(
					langService.getTranslationByPath('errors', 'authorizationBuyRequired'),
					'error'
				);
			}
			if (dragonStatus === EDragonStatus.Siring) {
				this.root.toast.makeToast(
					langService.getTranslationByPath('errors', 'authorizationSiringRequired'),
					'error'
				);
			}
			await this.root.gameStartHandler();
			return;
		}

		if (isBlocked) {
			this.root.toast.makeToast('Your account is blocked', 'error');
			return;
		}
		const dragon = await this.root.getDragon(dragonId);
		if (!dragon) return;

		switch (dragonStatus) {
			case EDragonStatus.Selling: {
				await dragon.buyDragon();
				/*				if (dragon.isLockedByTransaction) return;
				const currentState = this.getDragonState(dragon.id);
				if (currentState !== EDragonItemListState.Idle) {
					return;
				}
				try {
					this.changeDragonState(dragon.id, EDragonItemListState.Buying);
					const currentDragonPriceWei = await web3Controller.salePriceOf(dragonId);
					dragon.price = convertWeiToEth(currentDragonPriceWei);
					await web3Controller.buyDragon(dragon.id);
					dragon.status = EDragonStatus.None;
					this.changeDragonState(dragon.id, EDragonItemListState.Idle);
					this.root.toast.makeToast(
						langService.getTranslationByPath('notifications', 'successfulPurchase'),
						'success'
					);
				} catch (e) {
					this.changeDragonState(dragon.id, EDragonItemListState.Idle);
					handleWeb3Error(e);
				}*/
				break;
			}
			case EDragonStatus.Siring: {
				if (dragon.isLockedByTransaction) {
					this.root.toast.makeToast(
						langService.getTranslationByPath('notifications', 'dragonLocked')
					);
				}
				try {
					await this.root.breedDragon.loadBreedDragon(dragonId);
					this.root.router.changePage(ERoute.BreedDragon);
					this.root.dragonInventory.closeInventory();
				} catch (e) {
					commonNetworkError(e);
				}
				break;
			}
			case EDragonStatus.InArena: {
				if (dragon.isLockedByTransaction) {
					this.root.toast.makeToast(
						langService.getTranslationByPath('notifications', 'dragonLocked')
					);
				}
				try {
					window.open(getReplacedUrlById(ERoute.ArenaFightPreparing, dragonId));
				} catch (e) {
					commonNetworkError(e);
				}
				break;
			}
		}
	};

	onPreviewDragonClick = async (): Promise<void> => {
		if (!this.root.dragonPage) {
			return;
		}

		try {
			await this.root.dragonPage.loadDragon();
			await this.root.dragonPage.openPreviewModal();
		} catch (e) {
			commonNetworkError(e);
		}
	};

	searchDebounced = debounce(async (isAppendMode?: boolean) => {
		this.resetPagination();
		this.setParams({ search: this.draftParams.search });
		await this.load({ isAppendMode });
	}, 300);

	get dragons(): Dragon[] {
		return map(this.itemIds, (dragonId) => {
			return this.root.getDragonFromStore(dragonId);
		}).filter(identity) as Dragon[];
	}

	get eggs(): Egg[] {
		return map(this.itemIds, (dragonId) => {
			return this.root.getEggFromStore(dragonId);
		}).filter(identity) as Egg[];
	}
	load = async (config?: {
		isAppendMode?: boolean;
		isForceLoad?: boolean;
		isFirstLoad?: boolean;
	}): Promise<void> => {
		return;

		const { isAppendMode, isForceLoad, isFirstLoad } = config || {};
		if (!!this.onParamsChange && !isForceLoad) {
			return;
		}
		this.isFirstLoad = Boolean(isFirstLoad);
		this.state = EAsyncState.PENDING;
		try {
			const limit = this.getActualDragonsLimit(this.params);
			const from = ((this.params.page || 1) - 1) * limit;
			const getMethod =
				apiController[
					this.listMode === EDragonListMode.EGGS ? 'getEggsByPage' : 'getDragonsByPage'
				];

			const result = await getMethod({
				...this.params,
				currentUserId: this.root.currentUser.walletId || undefined,
				from,
				limit: limit,
			});

			let itemIds = [];
			if (this.listMode === EDragonListMode.DRAGONS) {
				const dragonsAsModels: Dragon[] = result.data.items.map((dragonData: IDragon) => {
					const drag = new Dragon(dragonData.id);
					drag.init(dragonData);
					return drag;
				});
				this.root.setBulkDragonsToStore(dragonsAsModels);
				itemIds = dragonsAsModels.map(({ id }) => id);
			} else {
				const eggsAsModels: Egg[] = result.data.items.map((eggData: IEgg) => {
					const egg = new Egg(eggData.id);
					egg.init(eggData);
					return egg;
				});
				this.root.setBulkEggsToStore(eggsAsModels);
				itemIds = eggsAsModels.map(({ id }) => id);
			}

			if (isAppendMode) {
				this.itemIds = this.itemIds.concat(itemIds);
			} else {
				this.itemIds = itemIds;
			}
			this.total = result.data.totalItems || result.data.Total || 0;

			//this.initFilterRanges(result.data.filters);
			this.state = EAsyncState.SUCCESS;
			this.isFirstLoad = false;
		} catch (e) {
			console.error(e);
			this.state = EAsyncState.ERROR;
		}
	};

	setDragonListUpdateInterval = (): void => {
		this.dragonListUpdateInterval = setInterval(() => {
			this.load();
		}, 60000);
	};

	clearDragonListUpdateInterval = (): void => {
		this.dragonListUpdateInterval && clearInterval(this.dragonListUpdateInterval);
	};

	initFilterRanges = (filters: { maxPrice: string; maxWins: number }) => {
		this.priceRange =
			this.priceRange === null
				? {
						min: 0,
						max: +(filters.maxPrice ? Number(filters.maxPrice) : 1).toFixed(2),
				  }
				: this.priceRange;
		this.winsRange =
			this.winsRange === null
				? {
						min: 0,
						max: filters.maxWins,
				  }
				: this.winsRange;
	};
}
