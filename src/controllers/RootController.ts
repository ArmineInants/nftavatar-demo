import { configure, makeAutoObservable } from 'mobx';
// import { getAccessToken } from 'axios-jwt';
// import { web3Controller } from 'controllers/Web3Controller';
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
import { OnboardingController } from 'controllers/util/OnboardingController';
import { LayoutController } from 'controllers/util/LayoutController';
import { ModalController } from 'controllers/util/ModalController';
import { DragonInventoryController } from 'controllers/util/DragonInventoryController';
import { WebSocketsController } from 'controllers/util/WebSocketsController';

import { EAsyncState } from 'enum/async';

import { DragonPageController } from 'controllers/dragon/DragonPageController';
//import { ChatController } from 'controllers/chat/ChatController';
import { ArenaController } from 'controllers/arena/ArenaController';
import { HomeController } from 'controllers/home/HomeController';
import { LatestUpdatesController } from 'controllers/latestUpdates/LatestUpdatesController';
import { SellDragonController } from 'controllers/sellDragon/SellDragonController';
import { BreedDragonController } from 'controllers/breedDragon/BreedDragonController';
import { GiftDragonController } from 'controllers/giftDragon/GiftDragonController';
import { PutForSiringController } from 'controllers/putForSiring/PutForSiringController';
import { BattleRequestsController } from 'controllers/battleRequests/BattleRequestsController';
import { ArenaCatalogController } from 'controllers/arenaCatalog/ArenaCatalogController';
import { MarketplaceCatalogController } from 'controllers/marketplace/MarketplaceCatalogController';

import { IAppSettings } from 'interfaces/AppSettings';

import { langService } from 'services/LangService';

import { gweiCostInEth } from 'constants/eth';

import { DragonArenaController } from 'controllers/dragonArena/DragonArenaController';
import { FightController } from 'controllers/arena/fight/FightController';

import { Dragon } from 'models/dragon/Dragon';
import { Egg } from 'models/egg/Egg';
import { DragonEggPageController } from 'controllers/dragonEgg/DragonEggPageController';
import { EReload } from 'enum/reload';
import { web3Controller } from 'controllers/Web3Controller';
import { EProviders, EWalletName } from 'enum/web3';
import { isCoinbaseBrowser } from 'utils/browser';
import { getAccessToken } from 'utils/axiosjwt';
import { ERoute } from 'enum/route';
import { AnalyticsController } from 'controllers/AnalyticsController';
import { DocumentsController } from 'controllers/documents/DocumentsController';
import { StorageController } from 'controllers/StorageController';

configure({
	enforceActions: 'never',
});

export class RootController {
	isGlobalLoading = false;

	gasCost: number | null = null;
	ethCost: number | null = null;
	getGasCostState: EAsyncState = EAsyncState.IDLE;

	dragonStore: { [id: string]: Dragon };
	eggStore: { [id: string]: Egg };

	eggsBreakTime: number | null = null;

	eggsCounts = {
		epic_egg_count_left: 0,
		epic_egg_count_sold: 0,
		epic_egg_count_total: 0,
		legendary_egg_count_left: 0,
		legendary_egg_count_sold: 0,
		legendary_egg_count_total: 0,
		random_egg_count_left: 0,
		random_egg_count_sold: 0,
		random_egg_count_total: 0,
	};

	dragonPage: DragonPageController | null;
	eggPage: DragonEggPageController | null;

	marketplaceCatalog: MarketplaceCatalogController;
	arenaCatalog: ArenaCatalogController;
	putForSiring: PutForSiringController;
	sellDragon: SellDragonController;
	breedDragon: BreedDragonController;
	giftDragon: GiftDragonController;
	currentUser: CurrentUserController;
	userProfile: UserProfileController;
	registration: UserRegistrationController;
	settings: UserSettingsController;
	withdrawal: UserWithdrawalController;
	share: ShareController;
	toast: ToastController;
	transactions: UserTransactionsController;
	wallet: UserSettingsWalletController;
	avatars: UserSettingsAvatarsController;
	//chat: ChatController;
	router: RouterController;
	analytics: AnalyticsController;
	websockets: WebSocketsController;
	dragonInventory: DragonInventoryController;
	arena: ArenaController;
	battleRequests: BattleRequestsController;
	home: HomeController;
	latestUpdates: LatestUpdatesController;
	documents: DocumentsController;
	dragonArena: DragonArenaController;
	dragonsBattle: FightController;
	onboarding: OnboardingController;
	layout: LayoutController;
	modal: ModalController;
	storage: StorageController;

	exampleTransactionState: EAsyncState = EAsyncState.IDLE;
	isOpenedWalletSelectionModal = false;

	appSettings: IAppSettings | null = null;

	constructor() {
		/* Modals */
		this.registration = new UserRegistrationController(this);

		/* Util */
		this.share = new ShareController(this);
		this.toast = new ToastController();
		this.dragonInventory = new DragonInventoryController(this);
		this.websockets = new WebSocketsController(this);
		this.onboarding = new OnboardingController(this);
		this.modal = new ModalController();

		this.dragonStore = {};
		this.eggStore = {};

		/* Pages */
		this.dragonPage = null;
		this.eggPage = null;
		this.putForSiring = new PutForSiringController(this);
		this.sellDragon = new SellDragonController(this);
		this.breedDragon = new BreedDragonController(this);
		this.giftDragon = new GiftDragonController(this);
		this.currentUser = new CurrentUserController(this);
		this.userProfile = new UserProfileController(this);
		this.settings = new UserSettingsController(this);
		this.withdrawal = new UserWithdrawalController(this);
		this.transactions = new UserTransactionsController(this);
		this.wallet = new UserSettingsWalletController(this);
		//this.chat = new ChatController(this);
		this.arena = new ArenaController(this);
		this.battleRequests = new BattleRequestsController(this);
		this.home = new HomeController(this);
		this.latestUpdates = new LatestUpdatesController(this);
		this.documents = new DocumentsController(this);
		this.marketplaceCatalog = new MarketplaceCatalogController(this);
		this.arenaCatalog = new ArenaCatalogController(this);
		this.avatars = new UserSettingsAvatarsController(this);
		this.dragonsBattle = new FightController(this);
		this.dragonArena = new DragonArenaController(this);
		this.layout = new LayoutController(this);

		this.router = new RouterController(this);
		this.analytics = new AnalyticsController(this);
		this.storage = new StorageController(this);
		makeAutoObservable(this);
		document.getElementById('warmupScreen')?.remove();
	}

	getDragon = async (dragonId: string, forceLoad = false): Promise<Dragon | undefined> => {
		if (!this.getDragonFromStore(dragonId) || forceLoad) {
			const dragon = new Dragon(dragonId);

			await dragon.load();

			this.setDragonToStore(dragon);
		}

		return this.getDragonFromStore(dragonId);
	};

	getDragonFromStore = (dragonId: string): Dragon | undefined => {
		return this.dragonStore[dragonId];
	};
	setDragonToStore = (dragon: Dragon): void => {
		this.dragonStore[dragon.id] = dragon;
	};
	setBulkDragonsToStore = (dragons: Dragon[]): void => {
		dragons.forEach(this.setDragonToStore);
	};

	getEgg = async (eggId: string, forceLoad = false): Promise<Egg | undefined> => {
		if (!this.getEggFromStore(eggId) || forceLoad) {
			const egg = new Egg(eggId);

			await egg.load();

			this.setEggToStore(egg);
		}

		return this.getEggFromStore(eggId);
	};

	getEggFromStore = (eggId: string): Egg | undefined => {
		return this.eggStore[eggId];
	};
	setEggToStore = (egg: Egg): void => {
		this.eggStore[egg.id] = egg;
	};
	setBulkEggsToStore = (eggs: Egg[]): void => {
		eggs.forEach(this.setEggToStore);
	};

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

	warmup = async (): Promise<void> => {
		if (this.router.currentPage !== ERoute.Main) {
			this.isGlobalLoading = true;
		}

		this.reloadWindowIfNeeded();

		// web3Controller.runChecks().then(() => {
		// 	setInterval(web3Controller.runChecks, 600);
		// });

		try {
			await this.fetchAppSettings();
			web3Controller.init().then();
			if (getAccessToken()) {
				await this.currentUser.init();
			}

			await this.triggerGameStartIfNeeded();

			// const eggsExpDate = await apiController.getEggsExpDate();
			// const eggsCounts = await apiController.getEggsSupply();
			// this.eggsBreakTime = eggsExpDate.data.Result.legendary * 1000;
			// this.eggsCounts = eggsCounts.data;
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

	gameStartHandler = async (): Promise<void> => {
		if (web3Controller.isProviderSet) {
			await web3Controller.resetControllerAndProvider();
		}

		if (isCoinbaseBrowser()) {
			await web3Controller.selectProvider(EProviders.Common, EWalletName.Coinbase);
		} else {
			this.registration.showInstructionsIfNotSetProvider();
		}
	};

	getCosts = async (): Promise<void> => {
		this.getGasCostState = EAsyncState.PENDING;
		try {
			const data = await apiController.getCosts();
			this.ethCost = data.data.ethCost;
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
