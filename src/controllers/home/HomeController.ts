import { makeAutoObservable, reaction } from 'mobx';
import { controller, RootController } from 'controllers/RootController';
import { DragonListController } from 'controllers/dragon/DragonListController';
import { HomeVideoController } from 'controllers/home/HomeVideoController';
import { PresaleParallaxController } from 'controllers/presale/PresaleParallaxController';
import { TimerController } from 'controllers/home/TimerController';
import { PresalePresentationController } from 'controllers/presale/PresalePresentationController';
import { langService } from 'services/LangService';
import { isMobileWidth } from 'utils/responsive';
import { ReserveEggsController } from '../presale/ReserveEggsController';
import { PRESALE_DATE } from 'constants/constants';

// const HOME_DRAGON_LIST_PARAMS = {
// 	limit: 4,
// 	page: 1,
// 	sortDirection: ESortDirection.DESC,
// };

export class HomeController {
	root: RootController;
	isReserveEggOpened = false;
	isCongratsOpen = false;
	congratsTransactionHash: string | null = null;

	// parallax: HomeParallaxController;
	parallax: PresaleParallaxController;
	presentation: PresalePresentationController;
	video: HomeVideoController;
	timer: TimerController;
	reserveEggsController: ReserveEggsController;

	buyDragonListController?: DragonListController;
	expensiveDragonListController?: DragonListController;
	rarestDragonListController?: DragonListController;
	belovedDragonListController?: DragonListController;

	eggListController?: DragonListController;

	presaleDate = PRESALE_DATE;
	isPresaleDateNotExpired = new Date().valueOf() < this.presaleDate;

	constructor(root: RootController) {
		this.root = root;

		// this.parallax = new HomeParallaxController();
		this.parallax = new PresaleParallaxController();
		this.presentation = new PresalePresentationController();

		this.video = new HomeVideoController();
		this.timer = new TimerController();
		this.reserveEggsController = new ReserveEggsController(root);

		(window as any).setPresaleDate = (timestamp: number) => this.setPresaleDate(timestamp);
		(window as any).resetPresaleTimer = () => this.setPresaleDate(new Date().valueOf() + 5000);
		(window as any).stopPresaleTimer = () => this.setPresaleDate(1635304405000);

		makeAutoObservable(this);
	}

	onArrive(): void {
		this.eggListController = new DragonListController({
			root: this.root,
			params: {
				page: 1,
				limit: 4,
				status: [],
			},
		});
		// this.buyDragonListController = new DragonListController({
		// 	root: this.root,
		// 	params: {
		// 		...HOME_DRAGON_LIST_PARAMS,
		// 		sortBy: EDragonSort.PRICE,
		// 		status: [EDragonStatus.Selling],
		// 	},
		// });
		// this.expensiveDragonListController = new DragonListController({
		// 	root: this.root,
		// 	params: {
		// 		...HOME_DRAGON_LIST_PARAMS,
		// 		sortBy: EDragonSort.PRICE,
		// 		status: [EDragonStatus.Selling],
		// 	},
		// });
		// this.rarestDragonListController = new DragonListController({
		// 	root: this.root,
		// 	params: {
		// 		...HOME_DRAGON_LIST_PARAMS,
		// 		sortBy: EDragonSort.TYPE,
		// 		typeFilter: [EDragonType.Legendary],
		// 	},
		// });
		// this.belovedDragonListController = new DragonListController({
		// 	root: this.root,
		// 	params: {
		// 		...HOME_DRAGON_LIST_PARAMS,
		// 		sortBy: EDragonSort.LIKES,
		// 	},
		// });

		// this.buyDragonListController?.load();
		// this.expensiveDragonListController?.load();
		// this.rarestDragonListController?.load();
		// this.belovedDragonListController?.load();
		this.eggListController?.load();
		// this.parallax.init();
		this.presentation.init();

		const checkPresaleDateInterval = setInterval(() => {
			this.isPresaleDateNotExpired = new Date().valueOf() < this.presaleDate;
		}, 1000);

		reaction(
			() => this.isPresaleDateNotExpired,
			async () => {
				if (!this.isPresaleDateNotExpired) {
					clearInterval(checkPresaleDateInterval);
					await this.root.home.reserveEggsController.onArrive();
				}
			}
		);
	}

	openCongratsBuyEgg = (transactionHash: string): void => {
		this.congratsTransactionHash = transactionHash;
		this.isCongratsOpen = true;
	};

	closeCongratsBuyEgg = (): void => {
		this.congratsTransactionHash = null;
		this.isCongratsOpen = false;
	};

	openReserveEgg = (): void => {
		const reserveEggModal = controller.storage.getItem('RESERVE_EWGG_MODAL');

		if (isMobileWidth() || !this.isPresaleDateNotExpired || reserveEggModal) return;
		controller.storage.setItem('RESERVE_EWGG_MODAL', 'true');
		this.isReserveEggOpened = true;
	};

	closeReserveEgg = (): void => {
		this.isReserveEggOpened = false;
	};

	availabilityMessagge = (): void => {
		controller.toast.makeToast(
			langService.getTranslationByPath('preSale', 'MainPage', 'Whitelist', 'availabilityTip'),
			'success'
		);
	};

	setPresaleDate = (date: number) => {
		this.presaleDate = date;
	};
}
