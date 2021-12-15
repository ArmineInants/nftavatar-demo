import { IAdditionalAction } from 'components/lists/dragons/DragonList/DragonList';
import { dragonsLimit } from 'constants/layout';
import { DragonListController } from 'controllers/dragon/DragonListController';
import { RootController } from 'controllers/RootController';
import { EDragonListType, EDragonType, IDragonListParams } from 'interfaces/Dragon';
import { makeAutoObservable } from 'mobx';
import { langService } from 'services/LangService';

interface IModalOptionsDI {
	title?: string;
	description?: string | null;
	isGoalVisible?: boolean;
	isPriceVisible?: boolean;
	isBirthdayVisible?: boolean;
	isBattlesWonVisible?: boolean;
	switch?: 'user' | 'market';
	dragonListType?: EDragonListType;
	isPreviewOnDragonClick?: boolean;
	isFightDragonSelect?: boolean;
	disabledTypeList?: EDragonType[];
}

interface IDragonPickProps {
	/** объект query params для построения запроса для списка драконов */
	paramsOverride?: IDragonListParams;
	/** коллекция данных для создания дополнительных действий для драконов в списке (например "вызов на бой") */
	additionalActions?: IAdditionalAction[];
	/** объект параметров для кастомизации модального окна */
	modalOptions?: IModalOptionsDI;
}

const MODAL_OPTIONS_DI_DEFAULT: IModalOptionsDI = {
	title: langService.getTranslationByPath('common', 'myDragons'),
	description: null,
	isGoalVisible: true,
	isPriceVisible: true,
	isBirthdayVisible: true,
	isBattlesWonVisible: true,
	switch: undefined,
	dragonListType: EDragonListType.DEFAULT,
	isPreviewOnDragonClick: false,
	disabledTypeList: [],
};

export class DragonInventoryController {
	dragonListController?: DragonListController;
	root: RootController;
	rejectPickingCallback: (() => void) | null = null;
	resolvePickingCallback: ((dragonId: string) => void) | null = null;
	isPickerOpened = false;

	modalOptions: IModalOptionsDI = MODAL_OPTIONS_DI_DEFAULT;
	dragonListAdditionalActions?: IAdditionalAction[];

	constructor(root: RootController) {
		this.root = root;
		makeAutoObservable(this);
	}

	openInventory = (): void => {
		this.isPickerOpened = true;
	};

	closeInventory = (): void => {
		if (this.rejectPickingCallback) {
			this.rejectPickingCallback();
		}

		this.reset();
	};

	finishDragonPick = (dragonId: string): void => {
		if (this.resolvePickingCallback) {
			this.resolvePickingCallback(dragonId);
		}

		this.reset();
	};

	switchSwitch = (value: 'user' | 'market'): void => {
		switch (value) {
			case 'user':
				this.modalOptions.switch = 'user';
				this.dragonListController?.breadSearch(true);
				break;
			case 'market':
				this.modalOptions.switch = 'market';
				this.dragonListController?.breadSearch(false);
				break;
		}
	};

	reset = (): void => {
		this.isPickerOpened = false;
		this.modalOptions = MODAL_OPTIONS_DI_DEFAULT;
		this.dragonListAdditionalActions = undefined;
	};

	/**
	 * Метод инициализирует выбор дракона из списка и является входной точкой для взаимодействия с контроллером
	 */
	pickDragon = async ({
		additionalActions,
		paramsOverride,
		modalOptions,
	}: IDragonPickProps): Promise<string> => {
		this.openInventory();

		if (additionalActions) {
			this.dragonListAdditionalActions = additionalActions;
		}

		if (modalOptions) {
			this.modalOptions = { ...MODAL_OPTIONS_DI_DEFAULT, ...modalOptions };
		}

		return new Promise((resolve, reject) => {
			this.rejectPickingCallback = reject;
			this.resolvePickingCallback = resolve;
			const pickParams = Object.assign(
				{},
				{
					limit: dragonsLimit,
					owner: this.root.currentUser.walletId || undefined,
					search: '',
					typeFilter: [],
					page: 1,
				},
				paramsOverride || {}
			);
			this.dragonListController = new DragonListController({
				root: this.root,
				params: pickParams,
				hooks: {
					onCardClick: (dragonId) => {
						resolve(dragonId);
					},
				},
			});

			// if (this.modalOptions.isPreviewOnDragonClick) {
			// 	this.dragonListController.onDragonClick =
			// 		this.dragonListController.onPutDragonToArena;
			// 	this.dragonListController.onDragonActionClick = async (dragonId) =>
			// 		this.finishDragonPick(dragonId);
			// 	this.finishDragonPick;
			// } else {
			this.dragonListController.onCardClick = this.finishDragonPick;
			// }

			this.dragonListController.load();
		});
	};
}
