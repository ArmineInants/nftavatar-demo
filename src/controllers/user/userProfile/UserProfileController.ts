import { action, computed, makeObservable, observable } from 'mobx';

import { apiController } from 'controllers/ApiController';
import { RootController } from 'controllers/RootController';
import { UserProfileReportFormController } from 'controllers/user/userProfile/UserProfileReportFormController';
import { PageController } from 'controllers/PageController';

import { EAsyncState } from 'enum/async';
import { EPageStatuses } from 'enum/pageStatus';

import { langService } from 'services/LangService';
import { copyToClipboard } from 'utils/copyToClipboard';
import { AvatarModel } from '../../../models/avatar.model';

export class UserProfileController extends PageController {
	private root: RootController

	public walletId: string | null = null;

	public nickname: string | null = null;

	public avatarId: number | null = null;

	public email: string | null = null;

	public activeTab: 1 | 2 = 1;

	public userState: {
		bought: number;
		claimed: number;
		reserved: number;
		tokens: number[];
	} = {
		bought: 0,
		claimed: 0,
		reserved: 0,
		tokens: [],
	};

	public maximumNovatars = 5;

	public isBlocked = false;

	public getUserInfoStatus: EAsyncState = EAsyncState.IDLE;

	public getNovatarsStatus: EAsyncState = EAsyncState.IDLE;

	public form: UserProfileReportFormController;

	public isOpenedReportModal = false;

	public isOpenedSettingsModal = false
	/* Determines whether the selected profile is the authorized user's own */
	public get isSelf (): boolean {
		const isWalletsEqual = this.root.currentUser.walletId?.toUpperCase() === this.walletId?.toUpperCase()
		return this.root.currentUser.isRegistered() && isWalletsEqual
	}
	/* Return avatars for authorized user or zero array for others */
	public get avatars(): AvatarModel[] {
		return this.isSelf ? this.root.currentUser.avatars : []
	}
	/**
	 * @constructor UserProfileController
	 * @param root {RootController}
	 */
	constructor(root: RootController) {
		super();

		this.root = root;

		this.form = new UserProfileReportFormController();

		makeObservable(this, {
			loadingStatus: observable,
			walletId: observable,
			nickname: observable,
			email: observable,
			activeTab: observable,
			avatarId: observable,
			userState: observable,
			isBlocked: observable,
			getUserInfoStatus: observable,
			getNovatarsStatus: observable,
			isOpenedReportModal: observable,
			isOpenedSettingsModal: observable,
			isSelf: computed,
			getUserInfoByWalletId: action,
		});
	}

	loadAllUserMintedAvatarsFromServer = async () => {
		return Promise.resolve()
	}

	getUserInfoByWalletId = async (walletId: string): Promise<void> => {
		this.changePageStatus(EPageStatuses.LOADING);
		
		// Если происходит попытка запросить юзера по кошельку текущего пользователя (например при заходе на свой профиль)
		// то обновится информация из бэка и занесутся данные из currentUser
		if (this.isSelf) {
			console.log('here')
			await this.root.currentUser.refreshUserData();
			this.nickname = this.root.currentUser.nickname;
			this.avatarId = this.root.currentUser.avatarId;
			this.userState = this.root.currentUser.userState;
			this.isBlocked = this.root.currentUser.isBlocked;
			this.walletId = walletId;
			await this.root.home.publicSaleController.refresh();
			this.userState.reserved = this.root.home.publicSaleController.userReservedItems.count;

			this.changePageStatus(EPageStatuses.SUCCESS);

			return;
		}

		this.getUserInfoStatus = EAsyncState.PENDING;

		try {
			const response = await apiController.getUserInfoByWalletId(walletId);

			if (!response) {
				this.changePageStatus(EPageStatuses.NOT_FOUND)
				return
			}

			this.nickname = response.data.nickname;
			this.avatarId = response.data.avatarId;
			this.walletId = walletId;
			this.getUserInfoStatus = EAsyncState.IDLE;
			this.changePageStatus(EPageStatuses.SUCCESS);
		} catch (e) {
			this.getUserInfoStatus = EAsyncState.ERROR;
			this.changePageStatus(EPageStatuses.NOT_FOUND);
		}
	};

	reportUser = async (): Promise<void> => {
		if (!this.form.isValidForm) return;

		if (this.walletId === null) {
			this.root.toast.makeToast(
				langService.getTranslationByPath('errors', 'reportError'),
				'error'
			);
			this.closeReportModal();
			return;
		}

		apiController.reportUser(this.walletId, this.form.textFieldValue);
		this.closeReportModal();
		this.form.reset();
		this.root.toast.makeToast(
			langService.getTranslationByPath('notifications', 'reportSuccess')
		);
	};

	openReportModal = async (): Promise<void> => {
		const isAuthOk = await this.root.currentUser.checkAndTriggerAuth(
			langService.getTranslationByPath('errors', 'authorizationReportError')
		);

		if (!isAuthOk) return;

		if (this.root.currentUser.walletId === this.walletId)
			return this.root.toast.makeToast(
				langService.getTranslationByPath('errors', 'selfReportError'),
				'error'
			);

		this.isOpenedReportModal = true;
	};

	closeReportModal = (): void => {
		this.isOpenedReportModal = false;
	};

	openSettingsModal = async (): Promise<void> => {
		this.isOpenedSettingsModal = true;
	};

	closeSettingsModal = (): void => {
		this.isOpenedSettingsModal = false;
	};

	copyWalletToClipboard = async (): Promise<void> => {
		if (!this.walletId) return;

		copyToClipboard(this.walletId);

		this.root.toast.makeToast(langService.getTranslationByPath('notifications', 'copied'));
	};

	reset = (): void => {
		this.walletId = null;
		this.nickname = null;
		this.avatarId = null;
		this.userState = {
			bought: 0,
			claimed: 0,
			reserved: 0,
			tokens: [],
		};
		this.isBlocked = false;
		this.email = null;
		this.root.subscription.resetEmail();
	};

	setEmail = (email: string): void => {
		this.email = email;
	};

	setActiveTab = (tab: 1 | 2) => {
		this.activeTab = tab;
	}
}

