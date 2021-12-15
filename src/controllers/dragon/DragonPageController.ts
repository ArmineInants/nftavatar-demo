import { makeObservable, observable, reaction } from 'mobx';

import { controller, RootController } from 'controllers/RootController';
import { apiController } from 'controllers/ApiController';
import { DragonSettingsFormController } from 'controllers/dragon/settings/DragonSettingsFormController';
import { DragonListController } from 'controllers/dragon/DragonListController';
import { DragonReportFormController } from 'controllers/dragon/DragonReportFormController';
import { PageController } from 'controllers/PageController';

import { IActiveBattleRequestProps } from 'interfaces/Battle';

import { ERoute } from 'enum/route';
import { EPageStatuses } from 'enum/pageStatus';

import { langService } from 'services/LangService';

import { getReplacedUrlById } from 'utils/url';

export class DragonPageController extends PageController {
	root: RootController;
	form: DragonSettingsFormController;
	reportForm: DragonReportFormController;

	dragonId: string;

	requests?: IActiveBattleRequestProps[];

	childrenListController?: DragonListController;
	nameShowInput = false;
	bioShowInput = false;
	isOpenedPutDragonToArenaModal = false;
	isOpenedReportDragonModal = false;
	isOpenedPreviewDragonModal = false;

	currentTab: 'info' | 'requests' = 'info';

	constructor(dragonId: string) {
		super();

		this.root = controller;

		this.dragonId = dragonId;

		makeObservable(this, {
			loadingStatus: observable,
			requests: observable,
			nameShowInput: observable,
			bioShowInput: observable,
			isOpenedPutDragonToArenaModal: observable,
			isOpenedReportDragonModal: observable,
			isOpenedPreviewDragonModal: observable,
			currentTab: observable,
			childrenListController: observable,
		});

		this.form = new DragonSettingsFormController();
		this.reportForm = new DragonReportFormController();

		this._initForm();
	}

	private _initForm = async () => {
		const dragon = await this.root.getDragon(this.dragonId);

		if (!dragon) {
			return;
		}

		this.form = new DragonSettingsFormController({
			name: dragon.name,
			biography: dragon.biography,
		});

		reaction(
			() => dragon.name,
			() => dragon.name && (this.form.draftName = dragon.name)
		);

		reaction(
			() => dragon.biography,
			() => dragon.biography && (this.form.draftBiography = dragon.biography)
		);
	};

	loadDragon = async (): Promise<void> => {
		this.changePageStatus(EPageStatuses.LOADING);

		const dragon = await this.root.getDragon(this.dragonId, true);

		this.changePageStatus(dragon ? EPageStatuses.SUCCESS : EPageStatuses.NOT_FOUND);
	};

	setName = async (): Promise<void> => {
		if (!this.form.formValidationState.name) return;

		const dragon = await this.root.getDragon(this.dragonId);

		await dragon?.setName(this.form.draftName);
	};

	setBiography = async (): Promise<void> => {
		if (!this.form.formValidationState.biography) return;

		const dragon = await this.root.getDragon(this.dragonId);

		await dragon?.setBiography(this.form.draftBiography);
	};

	resetForm = (): void => {
		this.nameShowInput = false;
		this.bioShowInput = false;

		this.form.reset();
	};

	toggleNameShowInput = (): void => {
		this.root.currentUser.informIfBlocked();

		this.nameShowInput = !this.nameShowInput;
	};

	toggleBioShowInput = (): void => {
		this.root.currentUser.informIfBlocked();

		this.bioShowInput = !this.bioShowInput;
	};

	putToSell = async (): Promise<void> => {
		const dragon = await this.root.getDragon(this.dragonId);

		const isBlocked = this.root.currentUser.informIfBlocked();
		const isLocked = dragon?.informIfLocked();

		if (isBlocked || isLocked || !dragon) return;

		this.root.router.changePage(getReplacedUrlById(ERoute.SellDragon, dragon.id));
	};

	putToSiring = async (): Promise<void> => {
		const dragon = await this.root.getDragon(this.dragonId);

		const isBlocked = this.root.currentUser.informIfBlocked();
		const isLocked = dragon?.informIfLocked();

		if (isBlocked || isLocked || !dragon) return;

		this.root.router.changePage(getReplacedUrlById(ERoute.PutOnSiring, dragon.id));
	};

	putToArena = async (): Promise<void> => {
		const dragon = await this.root.getDragon(this.dragonId);

		const isOk = await dragon?.putToArena();

		if (isOk && dragon) {
			this.root.router.changePage(getReplacedUrlById(ERoute.ArenaDragonControl, dragon.id));
		}
	};

	withDrawFromArena = async (): Promise<void> => {
		const dragon = await this.root.getDragon(this.dragonId);

		const isOk = await dragon?.withDrawFromArena();

		if (isOk && dragon) {
			this.root.router.changePage(getReplacedUrlById(ERoute.ArenaDragonControl, dragon.id));
		}
	};

	reportDragon = async (): Promise<void> => {
		if (!this.reportForm.isValidForm) return;

		const dragon = await this.root.getDragon(this.dragonId);

		if (!dragon) {
			this.root.toast.makeToast(
				langService.getTranslationByPath('errors', 'reportError'),
				'error'
			);
			this.closeReportModal();

			return;
		}

		await apiController.reportDragon(dragon.id, this.reportForm.textFieldValue);

		this.closeReportModal();

		this.reportForm.reset();

		this.root.toast.makeToast(
			langService.getTranslationByPath('notifications', 'reportSuccess')
		);
	};

	findAPair = async (): Promise<void> => {
		const dragon = await this.root.getDragon(this.dragonId);

		const isOk = await dragon?.findAPair();

		if (isOk) {
			this.root.router.changePage(ERoute.BreedDragon);
		}
	};

	selectMyBreedDragon = async (): Promise<void> => {
		const dragon = await this.root.getDragon(this.dragonId);

		const isOk = await dragon?.selectMyBreedDragon();

		if (isOk) {
			this.root.router.changePage(ERoute.BreedDragon);
		}
	};

	selectBreedDragon = async (): Promise<void> => {
		const dragon = await this.root.getDragon(this.dragonId);

		const isOk = await dragon?.selectBreedDragon();

		if (isOk) {
			this.root.router.changePage(ERoute.BreedDragon);
		}
	};

	selectArenaDragon = async (): Promise<void> => {
		const dragon = await this.root.getDragon(this.dragonId);

		const isOk = await dragon?.selectArenaDragon();

		if (isOk) {
			this.root.router.changePage(ERoute.ArenaFightPreparing);
			this.closePreviewModal();
		}
	};

	previewDragon = async (): Promise<void> => {
		await this.openPreviewModal();
	};

	openReportModal = async (): Promise<void> => {
		const isAuthOk = await this.root.currentUser.checkAndTriggerAuth(
			langService.getTranslationByPath('dragon', 'report', 'notLoggedInError')
		);

		if (!isAuthOk) return;

		this.isOpenedReportDragonModal = true;
	};

	closeReportModal = (): void => {
		this.isOpenedReportDragonModal = false;
	};

	openArenaModal = (): void => {
		this.isOpenedPutDragonToArenaModal = true;
	};

	closeArenaModal = (): void => {
		this.isOpenedPutDragonToArenaModal = false;
	};

	openPreviewModal = async (): Promise<void> => {
		const dragon = await this.root.getDragon(this.dragonId);

		this.isOpenedPreviewDragonModal = true;
		this.requests = this.root.battleRequests.requestsList.filter(
			(request) => request.entity.dragons.defender.id === dragon?.id
		);
	};

	closePreviewModal = (): void => {
		this.isOpenedPreviewDragonModal = false;
		this.currentTab = 'info';
	};

	switchTab = (value: 'info' | 'requests'): void => {
		this.currentTab = value;
	};
}
