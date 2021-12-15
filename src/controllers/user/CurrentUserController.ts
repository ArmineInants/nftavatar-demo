import { makeAutoObservable } from 'mobx';

import { apiController, requestRefresh } from 'controllers/ApiController';
import { web3Controller } from 'controllers/Web3Controller';
import { RootController } from 'controllers/RootController';
import { UserSettingsController } from 'controllers/user/settings/UserSettingsController';
import { DragonListController } from 'controllers/dragon/DragonListController';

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

	dragonListController?: DragonListController;

	constructor(root: RootController) {
		this.root = root;
		makeAutoObservable(this);
	}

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
		const sign: any = await web3Controller.signMessage(MESSAGE_TO_SIGN + nonce);
		await apiController.signUser(this.walletId, sign);
		await this.root.home.reserveEggsController.refresh();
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
		// this.email = null;
		this.walletId = null;
	};

	logout = async (): Promise<void> => {
		this.root.isGlobalLoading = true;
		selectedProviderStorage.removeProvider();
		await web3Controller.resetControllerAndProvider();

		this.root.modal.closeAllModals();

		// TODO: Uncomment when arena is ready
		// this.root.chat.logoutAndAuthAsGuest();

		await apiController.logoutUser();
		await this.init();

		this.root.isGlobalLoading = false;

		this.reset();
		this.root.registration.resetForm();
		this.root.settings.resetForm();
		this.root.router.changePage(ERoute.Main);
		this.root.home.reserveEggsController.reset();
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

			const { id, nickname /*, email*/, avatarId, unreadTransactions } = user;
			this.nickname = nickname;
			// this.email = email;
			this.avatarId = avatarId;
			this.walletId = id;
			this.unreadTransactions = unreadTransactions;

			await Promise.all([
				this.root.getCosts(),
				this.root.withdrawal.getUserBalance(),
				this.root.home.reserveEggsController.refresh(),
				// TODO: Uncomment when arena is ready
				// this.root.chat.logoutAndAuth(chatLogin, chatPassword),
			]);

			this.isRegistrationComplete = true;
			this.root.settings = new UserSettingsController(this.root);

			// TODO: Uncomment when arena is ready
			//this.root.battleRequests.initBattleRequestsSockets();

			return true;
		} catch (e) {
			await this.logout();
			return false;
		}
	};

	startAction = async (): Promise<boolean> => {
		this.walletId = web3Controller.getCurrentWalletId();

		if (!this.walletId) return false;

		const isUserRegistered = await this.checkIsUserRegistered();

		if (!isUserRegistered) {
			this.root.registration.openRegistration();
			return false;
		}

		await this.sign();
		await this.init();

		this.root.router.changePage(getEntityUrl(EEntityType.USER, this.walletId));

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
