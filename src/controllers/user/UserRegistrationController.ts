import { makeAutoObservable } from 'mobx';
import { controller, RootController } from 'controllers/RootController';
// import { apiController } from 'controllers/ApiController';
import { UserSettingsFormController } from 'controllers/user/settings/UserSettingsFormController';
import { EAsyncState } from 'enum/async';
import { web3Controller } from 'controllers/Web3Controller';
import { EBrowser } from 'enum/browser';
import { browserType } from 'utils/browser';
import { EReload } from 'enum/reload';
import { commonNetworkError } from 'utils/errorHandler';
import { EProviders, EWalletName } from 'enum/web3';
import { isMobileOrTablet, isStrictAndroid } from 'utils/responsive';

export class UserRegistrationController {
	root: RootController;
	isRegistrationOpened = false;
	isAgreed = false;
	form: UserSettingsFormController;

	isMetamaskInstructionsOpened = false;
	isOpenedMetamaskLockedModal = false;
	isOpenedDownloadMathWalletModal = false;
	isBrowserNotSupportedOpened = false;
	isAddGraffiti = false;
	registrationState: EAsyncState = EAsyncState.IDLE;

	constructor(root: RootController) {
		this.root = root;
		this.form = new UserSettingsFormController();
		makeAutoObservable(this);
	}

	register = async (): Promise<void> => {
		if (!this.root.currentUser.walletId) {
			return;
		}
		this.registrationState = EAsyncState.PENDING;
		try {
			await this.root.currentUser.sign();
		} catch (error: any) {
			if (error?.code !== 4001) {
				web3Controller.resetControllerAndProvider();
			} else {
				this.root.registration.isRegistrationOpened = false;
			}
			this.registrationState = EAsyncState.IDLE;
			return;
		}

		try {
			// await apiController.changeSettings(
			// 	this.root.currentUser.walletId,
			// 	this.form.draftNickname,
			// 	this.form.draftAvatarId
			// );
			this.root.analytics.sendEvent('sign_up');
			await this.root.currentUser.init();
		} catch (error) {
			console.error(error);
			commonNetworkError(error);
		}
		this.registrationState = EAsyncState.IDLE;

		this.closeRegistration();

		this.form.reset();
	};

	openRegistration = (): void => {
		this.isRegistrationOpened = true;
	};

	closeRegistration = (): void => {
		this.isRegistrationOpened = false;
		this.form.draftNickname = '';
	};

	openMetaMaskInstructions = (): void => {
		this.isMetamaskInstructionsOpened = true;
	};

	closeMetaMaskInstructions = (): void => {
		this.isMetamaskInstructionsOpened = false;
	};

	openMetamaskLockedModal = (): void => {
		this.isOpenedMetamaskLockedModal = true;
	};

	closeMetamaskLockedModal = (): void => {
		this.isOpenedMetamaskLockedModal = false;
	};

	openDownloadMathWalletModal = (): void => {
		this.isOpenedDownloadMathWalletModal = true;
	};

	closeDownloadMathWalletModal = (): void => {
		this.isOpenedDownloadMathWalletModal = false;
	};

	openBrowserNotSupported = (): void => {
		this.isBrowserNotSupportedOpened = true;
	};

	closeBrowserNotSupported = (): void => {
		this.isBrowserNotSupportedOpened = false;
	};

	openAddGraffiti = (): void => {
		this.isAddGraffiti = true;
	};

	closeAddGraffiti = (): void => {
		this.isAddGraffiti = false;
	};

	metamaskInstalled = (): void => {
		controller.storage.setItem(EReload.isReloadPageAgain, EReload.isReloadPageAgain);
		window.location.href = '?init=true'; // trigger metamask init
	};

	resetForm = (): void => {
		this.form.reset();
	};

	showInstructionsIfNotSetProvider = (): void => {
		if (!web3Controller.isProviderSet) {
			if (browserType() === EBrowser.Safari || isMobileOrTablet()) {
				const { selectProvider } = web3Controller;

				if (isStrictAndroid()) {
					const { openAndroidWalletAppWarning } = controller.home;
					openAndroidWalletAppWarning(() =>
						selectProvider(EProviders.WalletConnect, EWalletName.WalletConnect)
					);
				} else {
					selectProvider(EProviders.WalletConnect, EWalletName.WalletConnect);
				}

				return;
			}

			this.root.openWalletSelectionModal();
		}
	};

	toggleAgree = (isAgreed: boolean): void => {
		this.isAgreed = isAgreed;
	};
}
