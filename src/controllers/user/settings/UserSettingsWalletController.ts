import { makeAutoObservable } from 'mobx';
import { apiController } from 'controllers/ApiController';
import { RootController } from 'controllers/RootController';
import { langService } from 'services/LangService';

export class UserSettingsWalletController {
	root: RootController;

	isOpenedDisabledWalletModal = false;

	constructor(root: RootController) {
		this.root = root;

		makeAutoObservable(this);
	}

	disableWallet = async (): Promise<void> => {
		this.root.isGlobalLoading = true;
		try {
			if (this.root.currentUser.walletId === null) throw new Error('wallet ID is null');
			await apiController.removeAccountInformation();

			await this.root.currentUser.logout();
		} catch (_) {
			this.root.toast.makeToast(
				langService.getTranslationByPath('errors', 'disconnectWalletError'),
				'error'
			);
			return;
		}
		this.root.isGlobalLoading = false;
	};

	openDisableWalletModal = (): void => {
		this.isOpenedDisabledWalletModal = true;
	};

	closeDisableWalletModal = (): void => {
		this.isOpenedDisabledWalletModal = false;
	};
}
