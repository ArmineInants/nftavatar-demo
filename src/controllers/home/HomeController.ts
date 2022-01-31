import { makeAutoObservable } from 'mobx';
import { controller, RootController } from 'controllers/RootController';
import { HomeVideoController } from 'controllers/home/HomeVideoController';
import { PresaleLandingParallaxController } from 'controllers/presale/PresaleParallaxController';
// import { TimerController } from 'controllers/home/TimerController';
import { HomeAppearController } from 'controllers/home/AppearController';
import { langService } from 'services/LangService';
import { isMobileWidth } from 'utils/responsive';
import { PRESALE_DATE } from 'constants/constants';
import { HomeGalleryController } from './HomeGalleryController';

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

	appearing: HomeAppearController;
	parallax: PresaleLandingParallaxController;
	video: HomeVideoController;
	gallery: HomeGalleryController;
	// timer: TimerController;
	presaleDate = PRESALE_DATE;
	isPresaleDateNotExpired = new Date().valueOf() < this.presaleDate;
	isOpenedTwitterModal = false;

	constructor(root: RootController) {
		this.root = root;

		// this.parallax = new HomeParallaxController();
		this.parallax = new PresaleLandingParallaxController();
		this.appearing = new HomeAppearController();

		this.video = new HomeVideoController();
		this.gallery = new HomeGalleryController();
		// this.timer = new TimerController();

		// (window as any).setPresaleDate = (timestamp: number) => this.setPresaleDate(timestamp);
		// (window as any).resetPresaleTimer = () => this.setPresaleDate(new Date().valueOf() + 5000);
		// (window as any).stopPresaleTimer = () => this.setPresaleDate(1635304405000);

		makeAutoObservable(this);
	}

	onArrive(): void {
		this.appearing.init();
		this.parallax.init();
		// const checkPresaleDateInterval = setInterval(() => {
		// 	this.isPresaleDateNotExpired = new Date().valueOf() < this.presaleDate;
		// }, 1000);
		// reaction(
		// 	() => this.isPresaleDateNotExpired,
		// 	async () => {
		// 		if (!this.isPresaleDateNotExpired) {
		// 			clearInterval(checkPresaleDateInterval);
		// 			await this.root.home.reserveEggsController.onArrive();
		// 		}
		// 	}
		// );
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

	openTwitterModal = () => {
		this.isOpenedTwitterModal = true;
	};

	closeTwitterModal = () => {
		this.isOpenedTwitterModal = false;
	};
}
