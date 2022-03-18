import { configure, makeAutoObservable } from 'mobx';
import { apiController } from 'controllers/ApiController';
import { RouterController } from 'controllers/RouterController';

import { UserRegistrationController } from 'controllers/user/UserRegistrationController';
import { UserSettingsController } from 'controllers/user/settings/UserSettingsController';
import { CurrentUserController } from 'controllers/user/CurrentUserController';
import { UserWithdrawalController } from 'controllers/user/UserWithdrawalController';
import { UserTransactionsController } from 'controllers/user/UserTransactionsController';
import { UserSettingsWalletController } from 'controllers/user/settings/UserSettingsWalletController';
import { UserSettingsAvatarsController } from 'controllers/user/settings/UserSettingsAvatarsController';
import { UserProfileController } from 'controllers/user/userProfile/UserProfileController';

import { ShareController } from 'controllers/util/ShareController';
import { ToastController } from 'controllers/util/ToastController';
import { LayoutController } from 'controllers/util/LayoutController';
import { ModalController } from 'controllers/util/ModalController';

import { EAsyncState } from 'enum/async';

import { HomeController } from 'controllers/home/HomeController';
import { LatestUpdatesController } from 'controllers/latestUpdates/LatestUpdatesController';

import { IAppSettings } from 'interfaces/AppSettings';

import { langService } from 'services/LangService';

import { gweiCostInEth } from 'constants/eth';
import { EReload } from 'enum/reload';
import { web3Controller } from 'controllers/Web3Controller';
import { EProviders, EWalletName } from 'enum/web3';
import { isCoinbaseBrowser, isMetamaskMobileBrowser } from 'utils/browser';
import { getAccessToken } from 'utils/axiosjwt';
import { ERoute } from 'enum/route';
import { AnalyticsController } from 'controllers/AnalyticsController';
import { DocumentsController } from 'controllers/documents/DocumentsController';
import { StorageController } from 'controllers/StorageController';
import { isMobileOrTablet } from 'utils/responsive';
import { UserSubscriptionController } from 'controllers/user/UserSubscriptionController';
import { ESaleStageState } from './presale/ReserveController';

configure({
	enforceActions: 'never',
});

export class RootController {
	isGlobalLoading = false;

	gasCost: number | null = null;
	ethCost: number | null = null;
	getGasCostState: EAsyncState = EAsyncState.IDLE;

	currentUser: CurrentUserController;
	userProfile: UserProfileController;
	registration: UserRegistrationController;
	settings: UserSettingsController;
	subscription: UserSubscriptionController;
	withdrawal: UserWithdrawalController;
	share: ShareController;
	toast: ToastController;
	transactions: UserTransactionsController;
	wallet: UserSettingsWalletController;
	avatars: UserSettingsAvatarsController;
	router: RouterController;
	analytics: AnalyticsController;
	home: HomeController;
	latestUpdates: LatestUpdatesController;
	documents: DocumentsController;
	layout: LayoutController;
	modal: ModalController;
	storage: StorageController;

	exampleTransactionState: EAsyncState = EAsyncState.IDLE;
	isOpenedWalletSelectionModal = false;
	preventRedirect = false;

	appSettings: IAppSettings | null = null;

	constructor() {
		/* Modals */
		this.registration = new UserRegistrationController(this);

		/* Util */
		this.share = new ShareController(this);
		this.toast = new ToastController();
		this.modal = new ModalController();

		/* Pages */
		this.currentUser = new CurrentUserController(this);
		this.userProfile = new UserProfileController(this);
		this.settings = new UserSettingsController(this);
		this.withdrawal = new UserWithdrawalController(this);
		this.transactions = new UserTransactionsController(this);
		this.subscription = new UserSubscriptionController(this);
		this.wallet = new UserSettingsWalletController(this);
		this.home = new HomeController(this);
		this.latestUpdates = new LatestUpdatesController(this);
		this.documents = new DocumentsController(this);
		this.avatars = new UserSettingsAvatarsController(this);
		this.layout = new LayoutController(this);

		this.router = new RouterController(this);
		this.analytics = new AnalyticsController(this);
		this.storage = new StorageController(this);
		makeAutoObservable(this);
		this._setPresaleTestActions();
		// document.getElementById('warmupScreen')?.remove();
	}

	protected _setPresaleTestActions() {
		(window as any).testPtesale = {
			setPtesaleTime: (minutes: number) =>
				this.home.setPresaleDate(new Date().getTime() + minutes * 60000),
			setAmount: (left: number) => {
				// this.home.setPresaleDate(new Date().getTime());
				this.home.reserveController.presale.left = left;
				this.home.reserveController.setFinals();
			},
			setPrice: (price: number) => {
				// this.home.setPresaleDate(new Date().getTime());
				this.home.reserveController.presale.price = price;
				this.home.reserveController.setFinals();
			},
			setState: (index: number, isLive: boolean) => {
				const activePhaseSteps = this.home.reserveController.activePhase === '1' ? this.home.reserveController.phase1steps : this.home.reserveController.phase2steps;
				activePhaseSteps.forEach((step: any, ind) => {
					if (ind < index) {
						step.state = ESaleStageState.SoldOut;
						step.isActive = false;
					}
					if (ind === index) {
						step.state = isLive ? ESaleStageState.Live : ESaleStageState.Pending;
						step.isActive = true;
					}
					if (ind > index) {
						step.state = ESaleStageState.Pending;
						step.isActive = false;
					}
				})
				const stagesWrapper = document.getElementById('stages-wrapper');
				const liveWrapper = document.getElementById('liveWrapper');
				if (stagesWrapper && liveWrapper) {
					stagesWrapper.scrollTo({
						left:
							liveWrapper.offsetLeft +
							stagesWrapper.offsetLeft +
							liveWrapper.offsetWidth / 2 -
							stagesWrapper.offsetWidth / 2,
					});
				}

			},
			setPhaseSoldout: () => {
				this.home.reserveController.activePhase = '2';
				this.home.reserveController.setFinals();
			}
		};
	}

	triggerGameStartIfNeeded = async (): Promise<void> => {
		const search = window.location.search;
		const params = new URLSearchParams(search);
		const shouldInitGameStart = !!params.get('init');

		if (shouldInitGameStart) {
			await web3Controller.selectProvider(EProviders.Common, null);
		}
	};

	reloadWindowIfNeeded = () => {
		if (controller.storage.getItem(EReload.isReloadPageAgain)) {
			controller.storage.removeItem(EReload.isReloadPageAgain);
			window.location.reload();
		}
	};

	loadFonts = () =>
		new Promise(function (resolve, reject) {
			try {
				const hideWarmupAndPlayVideo = () => {
					const warmupScreen = document.getElementById('warmupScreen');
					const promoVideo = document.getElementById('promoVideo');
					if (promoVideo && warmupScreen) {
						// @ts-ignore
						promoVideo.currentTime = 0;
					}
					warmupScreen?.remove();
					resolve(true);
				};

				document.fonts.ready.then(hideWarmupAndPlayVideo);
				setTimeout(hideWarmupAndPlayVideo, 3000);
			} catch (e) {
				reject(e);
			}
		});

	warmup = async (): Promise<void> => {
		if (this.router.currentPage !== ERoute.Main) {
			this.isGlobalLoading = true;
		}
		await this.home.reserveController.getPresales();
		await this.loadFonts();
		this.reloadWindowIfNeeded();

		try {
			await this.fetchAppSettings();
			web3Controller.init().then();
			if (getAccessToken()) {
				await this.currentUser.init();
			}

			await this.triggerGameStartIfNeeded();
			this.isGlobalLoading = false;
		} catch (error) {
			console.error(error);
			this.toast.makeToast(
				langService.getTranslationByPath('errors', 'reloadError'),
				'error',
				{
					autoClose: false,
					closeOnClick: false,
				}
			);
			this.isGlobalLoading = false;
		}
	};

	gameStartHandler = async (preventRedirect: boolean | undefined = false): Promise<void> => {
		if (preventRedirect) {
			this.preventRedirect = preventRedirect;
		}

		if (web3Controller.isProviderSet && !isMobileOrTablet()) {
			await web3Controller.resetControllerAndProvider();
		}

		if (isCoinbaseBrowser()) {
			await web3Controller.selectProvider(EProviders.Common, EWalletName.Coinbase);
			return;
		}

		if (isMetamaskMobileBrowser()) {
			await web3Controller.selectProvider(EProviders.Common, EWalletName.Metamask);
			return;
		}

		this.registration.showInstructionsIfNotSetProvider();
	};

	getCosts = async (): Promise<void> => {
		this.getGasCostState = EAsyncState.PENDING;
		try {
			const data = await apiController.getCosts();
			this.ethCost = data.data.result.ethRate;
		} catch (e) {
			this.ethCost = null;
		}

		try {
			const gasCost = await web3Controller.getGasCost();
			// Gwei
			this.gasCost = Number(gasCost);
		} catch (e) {
			this.getGasCostState = EAsyncState.ERROR;
			this.gasCost = null;
		}

		this.getGasCostState = EAsyncState.IDLE;
	};

	convertEthToDollars = (eth: string | null): number => {
		if (this.ethCost === null || !eth) return 0;
		return Number((parseFloat(eth) * this.ethCost).toFixed(2));
	};

	convertGweiToEth = (gasGwei: number | null): number | null => {
		if (gasGwei === null) return null;
		return gasGwei * gweiCostInEth;
	};

	fetchAppSettings = async (): Promise<void> => {
		const data = await apiController.getAppSettings();

		const infuraId = data.infura.projectId;
		console.info(`Infura ID: ${infuraId.slice(-4)}`);

		this.appSettings = data;
	};

	openWalletSelectionModal = () => {
		this.isOpenedWalletSelectionModal = true;
	};

	closeWalletSelectionModal = () => {
		this.isOpenedWalletSelectionModal = false;
	};
}

export const controller = new RootController();
