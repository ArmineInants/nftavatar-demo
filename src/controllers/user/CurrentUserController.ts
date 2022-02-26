import { makeAutoObservable } from 'mobx';

import { apiController, requestRefresh } from 'controllers/ApiController';
import { web3Controller } from 'controllers/Web3Controller';
import { controller, RootController } from 'controllers/RootController';
import { UserSettingsController } from 'controllers/user/settings/UserSettingsController';

import { MESSAGE_TO_SIGN } from 'constants/constants';

import { getEntityUrl } from 'utils/url';

import { EEntityType } from 'enum/entity';
import { ERoute } from 'enum/route';

import { langService } from 'services/LangService';
import { selectedProviderStorage } from 'web3/SelectedProviderStorage';
import { getRefreshToken, IAuthTokens, setAuthTokens } from 'utils/axiosjwt';
import { EAsyncState } from 'enum/async';

export class CurrentUserController {
	root: RootController;
	walletId: string | null = null;
	isRegistrationComplete = false;
	isAuthorized = false;
	isBlocked = false;
	nickname: string | null = null;
	isInWishlist = false;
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
	// email: string | null = null;
	avatarId: number | null = null;
	unreadTransactions = 0;
	balance: {
		currentEth: number | null;
		totalEarned: number | null;
		withdrawGasFee: number | null;
	} = {
		currentEth: null,
		totalEarned: null,
		withdrawGasFee: null,
	};

	constructor(root: RootController) {
		this.root = root;
		makeAutoObservable(this);
	}

	initWallet = () => {
		this.walletId = web3Controller.getCurrentWalletId();
	};

	init = async (withoutReset?: boolean): Promise<void> => {
		!withoutReset && this.reset();
		if (apiController.isUserLogged()) {
			await this.load();
		}
	};

	isRegistered = (): boolean => {
		return this.isRegistrationComplete && this.isAuthorized;
	};

	sign = async (): Promise<void> => {
		if (!this.walletId) return;

		const nonce: any = await apiController.getNonce(this.walletId);
		let sign: any = undefined;
		setTimeout(() => {
			if (!sign) {
				this.root.registration.registrationState = EAsyncState.IDLE;
				this.root.registration.closeRegistration();
				controller.toast.makeToast('Unable to sign message', 'error');
			}
		}, 5000);
		sign = await web3Controller.signMessage(MESSAGE_TO_SIGN + nonce);
		await apiController.signUser(this.walletId, sign);
		await this.root.home.reserveController.refresh();
		if (web3Controller.selectedWeb3Provider === null) {
			throw new Error('provider is not selected');
		}
		selectedProviderStorage.setProvider(web3Controller.selectedWeb3Provider);
		this.root.analytics.sendEvent('login', {
			loginMethod: web3Controller.selectedWeb3Provider,
		});
		this.isAuthorized = true;
	};

	reset = (): void => {
		this.isAuthorized = false;
		this.isRegistrationComplete = false;
		this.nickname = null;
		this.walletId = null;
	};

	logout = async (goToMain = true): Promise<void> => {
		this.root.isGlobalLoading = true;
		selectedProviderStorage.removeProvider();
		await web3Controller.resetControllerAndProvider();

		this.root.modal.closeAllModals();

		await apiController.logoutUser();
		await this.init();

		this.root.isGlobalLoading = false;

		this.reset();
		this.root.registration.resetForm();
		this.root.settings.resetForm();

		//Чтобы подписка метамаска в приложении не открывалась после логаута
		this.root.storage.setItem('userLogout', 'true');

		goToMain && this.root.router.changePage(ERoute.Main);
	};

	checkIsUserRegistered = async (): Promise<boolean> => {
		if (!this.walletId) return false;
		const isUserRegistered = await apiController.isUserRegistered(this.walletId);
		this.isAuthorized = true;
		return isUserRegistered;
	};

	refreshTokens = async (): Promise<void> => {
		const refreshToken = getRefreshToken();
		if (!refreshToken) return;
		const tokens: IAuthTokens = (await requestRefresh(refreshToken)) as IAuthTokens;
		setAuthTokens(tokens);
	};

	load = async (): Promise<boolean> => {
		this.isAuthorized = true;
		try {
			await this.refreshTokens();
			const user = await apiController.getUserSelf();
			if (!user) {
				await this.logout();
				return false;
			}

			const { walletAddress, nickname, avatarId, state } = user;
			this.nickname = nickname;
			this.avatarId = avatarId;
			this.walletId = walletAddress;
			this.userState = state;
			// this.unreadTransactions = unreadTransactions;
			await Promise.all([this.root.getCosts(), this.root.withdrawal.getUserBalance()]);
			const email = await apiController.getUserWishlistEmail();

			this.isRegistrationComplete = true;
			this.isInWishlist = !!email;
			if (this.isInWishlist) {
				const milliseconds = 15 * 60 * 1000;
				this.root.home.presaleDate = this.root.home.presaleDate - milliseconds;
			}
			this.root.settings = new UserSettingsController(this.root);

			return true;
		} catch (e) {
			await this.logout();
			return false;
		}
	};

	startAction = async (preventRedirect?: boolean): Promise<boolean> => {
		this.walletId = web3Controller.getCurrentWalletId();

		if (!this.walletId) return false;

		const isUserRegistered = await this.checkIsUserRegistered();

		if (!isUserRegistered) {
			this.root.registration.openRegistration();
			return false;
		}

		await this.sign();
		await this.init();

		if (!preventRedirect && !this.root.preventRedirect) {
			this.root.router.changePage(getEntityUrl(EEntityType.USER, this.walletId));
		}

		return true;
	};

	informIfBlocked = (): boolean => {
		if (this.isBlocked) {
			this.root.toast.makeToast(
				langService.getTranslationByPath('user', 'yourAccountBlocked'),
				'error'
			);
		}

		return this.isBlocked;
	};

	checkAndTriggerAuth = async (errorMessage: string): Promise<boolean> => {
		if (!this.isRegistered() || !this.walletId) {
			this.root.toast.makeToast(errorMessage, 'error');

			await this.root.gameStartHandler();

			return false;
		}

		return true;
	};
}
