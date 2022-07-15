import { action, computed, makeObservable, observable } from 'mobx';

import { apiController } from 'controllers/ApiController';
import { RootController } from 'controllers/RootController';
import { UserProfileReportFormController } from 'controllers/user/userProfile/UserProfileReportFormController';
import { PageController } from 'controllers/PageController';

import { EAsyncState } from 'enum/async';
import { EPageStatuses } from 'enum/pageStatus';

import { langService } from 'services/LangService';
import { copyToClipboard } from 'utils/copyToClipboard';

export class UserProfileController extends PageController {
	root: RootController;

	walletId: string | null = null;
	nickname: string | null = null;
	avatarId: number | null = null;
	email: string | null = null;
	userState: {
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

	maximumNovatars = 5;

	isBlocked = false;

	totalNovatars: number | null = null;

	getUserInfoStatus: EAsyncState = EAsyncState.IDLE;
	getNovatarsStatus: EAsyncState = EAsyncState.IDLE;

	form: UserProfileReportFormController;

	isOpenedReportModal = false;
	isOpenedSettingsModal = false;

	constructor(root: RootController) {
		super();

		this.root = root;

		this.form = new UserProfileReportFormController();

		makeObservable(this, {
			loadingStatus: observable,
			walletId: observable,
			nickname: observable,
			email: observable,
			avatarId: observable,
			userState: observable,
			isBlocked: observable,
			getUserInfoStatus: observable,
			getNovatarsStatus: observable,
			isOpenedReportModal: observable,
			isOpenedSettingsModal: observable,
			totalNovatars: observable,
			getUserInfoByWalletId: action,
			isSelf: computed
		});
	}

	/**
	 * @public
	 * Determines whether the selected profile is the authorized user's own
	 */
	get isSelf () {
		const isWalletsEqual = this.root.currentUser.walletId?.toUpperCase() === this.walletId?.toUpperCase()
		return this.root.currentUser.isRegistered() && isWalletsEqual
	}

	getUserInfoByWalletId = async (walletId: string): Promise<void> => {
		this.changePageStatus(EPageStatuses.LOADING);
		
		// Если происходит попытка запросить юзера по кошельку текущего пользователя (например при заходе на свой профиль)
		// то запрос на бек не будет выполнен, а в userProfile занесутся данные из currentUser
		if (
			this.root.currentUser.walletId?.toUpperCase() === walletId.toUpperCase() &&
			this.root.currentUser.isRegistered()
		) {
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
				this.changePageStatus(EPageStatuses.NOT_FOUND);

				return;
			}

			this.nickname = response.data.nickname;
			this.avatarId = response.data.avatarId;
			// this.userState = response.data.state;
			// this.isBlocked = response.data.isBlocked;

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
		this.totalNovatars = null;
		this.isBlocked = false;
		this.email = null;
		this.root.subscription.resetEmail();
	};

	setEmail = (email: string): void => {
		this.email = email;
	};
}

