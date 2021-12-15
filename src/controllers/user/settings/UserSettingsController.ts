import { makeAutoObservable } from 'mobx';
import { RootController } from 'controllers/RootController';
import { apiController } from 'controllers/ApiController';
import { UserSettingsFormController } from 'controllers/user/settings/UserSettingsFormController';
import { langService } from 'services/LangService';
import { EAsyncState } from 'enum/async';

export class UserSettingsController {
	root: RootController;
	form: UserSettingsFormController;

	changeSettingsState: EAsyncState;

	constructor(root: RootController) {
		this.root = root;
		this.form = new UserSettingsFormController({
			nickname: root.currentUser.nickname || '',
			// email: root.currentUser.email || '',
			avatarId: root.currentUser.avatarId,
			walletId: root.currentUser.walletId || '',
		});
		this.changeSettingsState = EAsyncState.IDLE;

		makeAutoObservable(this);
	}

	changeSettings = async (): Promise<void> => {
		if (!this.form.isValid || !this.root.currentUser.walletId) {
			return;
		}

		if (this.root.currentUser.isBlocked) {
			this.root.toast.makeToast(
				langService.getTranslationByPath('user', 'yourAccountBlocked'),
				'error'
			);
			return;
		}

		this.changeSettingsState = EAsyncState.PENDING;
		try {
			await apiController.changeSettings(
				this.form.draftWalletId,
				this.form.draftNickname,
				// this.form.draftEmail,
				this.form.draftAvatarId
			);
			await this.root.currentUser.init(true);
			this.root.toast.makeToast(
				langService.getTranslationByPath('notifications', 'settingsSaved')
			);
		} catch (e) {
			console.error(e);
			this.root.toast.makeToast(
				langService.getTranslationByPath('errors', 'changeSettingsError'),
				'error'
			);
		}
		this.changeSettingsState = EAsyncState.IDLE;
	};

	resetForm = (): void => {
		this.form.reset();
	};

	resetFormToDefault = (): void => {
		this.form.setDefaultForm({
			nickname: this.root.currentUser.nickname || '',
			// email: this.root.currentUser.email || '',
			avatarId: this.root.currentUser.avatarId,
			walletId: this.root.currentUser.walletId || '',
		});
	};
}
