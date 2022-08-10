import { makeAutoObservable, reaction } from 'mobx';
import { controller, RootController } from 'controllers/RootController';
import { HomeVideoController } from 'controllers/home/HomeVideoController';
// import { PresaleLandingParallaxController } from 'controllers/presale/PresaleParallaxController';
import { HomeAppearController } from 'controllers/home/AppearController';
import { isMobileWidth } from 'utils/responsive';
import { HomeGalleryController } from './HomeGalleryController';
import { PUBLICSALE_DATE, REVEAL_DATE } from 'constants/constants';
import { ReservesController } from 'controllers/presale/ReserveController';
// import { NovacityAppearController } from './AppearControllerNovacity';
import { ModalTemplateController } from './ModalTemplateController';
import { PublicSaleController } from 'controllers/publicSale/PublicSaleController';

export class HomeController {
	root: RootController;
	isReserveNovatarOpened = false;
	isCongratsOpen = false;
	congratsTransactionHash: string | null = null;

	appearing: HomeAppearController;
	// appearingNovacity: NovacityAppearController;
	reserveController: ReservesController;
	publicSaleController: PublicSaleController;
	// parallax: PresaleLandingParallaxController;
	video: HomeVideoController;
	gallery: HomeGalleryController;
	modalTemplate: ModalTemplateController;
	publicsaleDate = PUBLICSALE_DATE;
	isPresaleDateNotExpired = false;
	isPublicsaleDateNotExpired = new Date().valueOf() < this.publicsaleDate;
	growupDate: number;
	isGrowupDateNotExpired: boolean;
	isOpenedTwitterModal = false;
	isAndroidWalletAppWarningOpened = false;
	casinoConstructed = false;
	androidWalletAppWarningCallback: () => any = () => false;
	
	constructor(root: RootController) {
		this.root = root;
		// this.parallax = new PresaleLandingParallaxController();
		this.appearing = new HomeAppearController();
		// this.appearingNovacity = new NovacityAppearController();
		this.reserveController = new ReservesController(root);
		this.publicSaleController = new PublicSaleController(root);
		this.growupDate = (Number(this.publicSaleController.publicsale.growUpTime) * 1000 + REVEAL_DATE);
		this.isGrowupDateNotExpired = new Date().valueOf() < this.growupDate;
		this.video = new HomeVideoController();
		this.gallery = new HomeGalleryController();
		this.modalTemplate = new ModalTemplateController();

		makeAutoObservable(this);
	}

	onArrive(): void {
		this.appearing.init();
		// this.appearingNovacity.init();
		// this.parallax.init();
		if (!this.isPublicsaleDateNotExpired) {
			this.root.home.publicSaleController.onArrive();
			this.growupDate = (Number(this.publicSaleController.publicsale.growUpTime) * 1000 + REVEAL_DATE);
		}
		const checkPublicsaleDateInterval = setInterval(() => {
			this.isPublicsaleDateNotExpired = new Date().valueOf() < this.publicsaleDate;
		}, 1000);
		const checkGrowUpDateInterval = setInterval(() => {
			this.isGrowupDateNotExpired = new Date().valueOf() < this.growupDate;
		}, 1000);
		reaction(
			() => this.isPublicsaleDateNotExpired,
			async () => {
				if (!this.isPublicsaleDateNotExpired) {
					clearInterval(checkPublicsaleDateInterval);
					await this.root.home.publicSaleController.onArrive();
					// this.appearingNovacity.setSalesStatusAppeared();
				}
			}
		);
		reaction(
			() => this.isGrowupDateNotExpired,
			async () => {
				if (!this.isGrowupDateNotExpired) {
					clearInterval(checkGrowUpDateInterval);
				}
			}
		);
	}

	openCongratsBuyNovatar = (transactionHash: string): void => {
		this.congratsTransactionHash = transactionHash;
		this.isCongratsOpen = true;
	};

	closeCongratsBuyNovatar = (): void => {
		this.congratsTransactionHash = null;
		this.isCongratsOpen = false;
	};

	openAndroidWalletAppWarning = (callback: any): void => {
		const notShowModal = controller.storage.getItem('NOT_SHOW_DAPP_WARNING_MODAL');
		if (notShowModal) {
			callback();
		} else {
			this.isAndroidWalletAppWarningOpened = true;
			this.androidWalletAppWarningCallback = callback;
		}
	};

	closeAndroidWalletAppWarning = (): void => {
		this.isAndroidWalletAppWarningOpened = false;
	};

	openReserveNovatar = (): void => {
		const reserveNovatarModal = controller.storage.getItem('RESERVE_EWGG_MODAL');

		if (isMobileWidth() || reserveNovatarModal) return;
		controller.storage.setItem('RESERVE_EWGG_MODAL', 'true');
		this.isReserveNovatarOpened = true;
	};

	closeReserveNovatar = (): void => {
		this.isReserveNovatarOpened = false;
	};

	openTwitterModal = () => {
		this.isOpenedTwitterModal = true;
	};

	closeTwitterModal = () => {
		this.isOpenedTwitterModal = false;
	};

	setPublicsaleDate = (date: number) => {
		this.publicsaleDate = date;
	};
	setGrowupDate = (date: number) => {
		this.growupDate = date;
	};
}
