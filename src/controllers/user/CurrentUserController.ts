import { makeAutoObservable } from 'mobx';

import { apiController, requestRefresh } from 'controllers/ApiController';
import { web3Controller } from 'controllers/Web3Controller';
import { RootController } from 'controllers/RootController';
import { UserSettingsController } from 'controllers/user/settings/UserSettingsController';

import { MESSAGE_TO_SIGN } from 'constants/constants';

import { getEntityUrl } from 'utils/url';

import { EEntityType } from 'enum/entity';
import { ERoute } from 'enum/route';

import { langService } from 'services/LangService';
import { selectedProviderStorage } from 'web3/SelectedProviderStorage';
import { getRefreshToken, IAuthTokens, setAuthTokens } from 'utils/axiosjwt';

export class CurrentUserController {
	root: RootController;
	walletId: string | null = null;
	isRegistrationComplete = false;
	isAuthorized = false;
	isBlocked = false;
	nickname: string | null = null;
	isInWishlist = false;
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

	init = async (withoutReset?: boolean): Promise<void> => {
		alert(`init 1`)
		!withoutReset && this.reset();
		alert(`init 2`)
		if (apiController.isUserLogged()) {
			alert(`init 3`)
			await this.load();
		}
	};

	isRegistered = (): boolean => {
		return this.isRegistrationComplete && this.isAuthorized;
	};

	sign = async (): Promise<void> => {
		if (!this.walletId) return;

		const nonce: any = await apiController.getNonce(this.walletId);

		alert(`sign1`)
		const sign: any = await web3Controller.signMessage(MESSAGE_TO_SIGN + nonce);
		alert(`sign2`)
		await apiController.signUser(this.walletId, sign);
		alert(`sign3`)
		if (web3Controller.selectedWeb3Provider === null) {
			throw new Error('provider is not selected');
		}
		selectedProviderStorage.setProvider(web3Controller.selectedWeb3Provider);
		alert(`sign4`)
		this.root.analytics.sendEvent('login', {
			loginMethod: web3Controller.selectedWeb3Provider,
		});
		alert(`sign5`)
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

			const { id, nickname, avatarId, unreadTransactions } = user;
			this.nickname = nickname;
			this.avatarId = avatarId;
			this.walletId = id;
			this.unreadTransactions = unreadTransactions;

			await Promise.all([this.root.getCosts(), this.root.withdrawal.getUserBalance()]);
			const email = await apiController.getUserWishlistEmail();

			this.isRegistrationComplete = true;
			this.isInWishlist = !!email;
			this.root.settings = new UserSettingsController(this.root);

			return true;
		} catch (e) {
			await this.logout();
			return false;
		}
	};

	startAction = async (): Promise<boolean> => {
		alert(`st1`)
		this.walletId = web3Controller.getCurrentWalletId();

		if (!this.walletId) return false;

		alert(`st2`)

		const isUserRegistered = await this.checkIsUserRegistered();

		if (!isUserRegistered) {
			alert(`st3`)
			this.root.registration.openRegistration();
			return false;
		}

		alert(`st4`)

		await this.sign();
		alert(`st5`)
		await this.init();
		alert(`st6`)
		if (!this.root.preventRedirect) {
			alert(`st change`)
			this.root.router.changePage(getEntityUrl(EEntityType.USER, this.walletId));
		}

		alert(`st posl`)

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
