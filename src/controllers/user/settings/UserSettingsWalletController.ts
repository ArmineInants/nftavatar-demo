import { makeAutoObservable } from 'mobx';
import { apiController } from 'controllers/ApiController';
import { RootController } from 'controllers/RootController';
import { langService } from 'services/LangService';

export class UserSettingsWalletController {
	root: RootController;

	isOpenedDisabledWalletModal = false;
	isOpenedCongratsWishlistModal = false;

	constructor(root: RootController) {
		this.root = root;

		makeAutoObservable(this);
	}

	disableWallet = async (): Promise<void> => {
		this.root.isGlobalLoading = true;
		try {
			if (this.root.currentUser.walletId === null) throw new Error('wallet ID is null');
			await apiController.removeAccountInformation(this.root.currentUser.walletId);

			await this.root.currentUser.logout();
			this.root.userProfile.email = null;
		} catch (_) {
			this.root.toast.makeToast(
				langService.getTranslationByPath('errors', 'disconnectWalletError'),
				'error'
			);
			return;
		}
		this.root.isGlobalLoading = false;
	};

	addWalletToWishlist = async (): Promise<void> => {
		const { email } = this.root.userProfile;
		if (!email) return;
		this.root.isGlobalLoading = true;
		try {
			if (this.root.currentUser.walletId === null) throw new Error('wallet ID is null');
			await apiController.addToWishlist(email);
			this.openCongratsWishlistModal();
			this.root.currentUser.isInWishlist = true;
		} catch (_) {
			this.root.toast.makeToast('Incorrect email, please try again', 'error');
			// return;
		}
		this.root.isGlobalLoading = false;
	};

	removeWalletFromWishlist = async (): Promise<void> => {
		this.root.isGlobalLoading = true;
		try {
			if (this.root.currentUser.walletId === null) throw new Error('wallet ID is null');
			await apiController.removeFromWishlist();
			this.root.currentUser.isInWishlist = false;
		} catch (_) {
			this.root.toast.makeToast('Failed to disconnect', 'error');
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

	openCongratsWishlistModal = (): void => {
		this.isOpenedCongratsWishlistModal = true;
	};

	closeCongratsWishlistModal = (): void => {
		this.isOpenedCongratsWishlistModal = false;
	};
}
