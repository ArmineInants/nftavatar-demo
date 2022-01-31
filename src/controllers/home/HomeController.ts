import { makeAutoObservable } from 'mobx';
import { controller, RootController } from 'controllers/RootController';
import { HomeVideoController } from 'controllers/home/HomeVideoController';
import { HomeAppearController } from 'controllers/home/AppearController';
import { isMobileWidth } from 'utils/responsive';
import { HomeGalleryController } from './HomeGalleryController';

export class HomeController {
	root: RootController;
	isReserveNovatarOpened = false;
	isCongratsOpen = false;
	congratsTransactionHash: string | null = null;

	appearing: HomeAppearController;
	video: HomeVideoController;
	gallery: HomeGalleryController;

	constructor(root: RootController) {
		this.root = root;
		this.appearing = new HomeAppearController();

		this.video = new HomeVideoController();
		this.gallery = new HomeGalleryController();
		makeAutoObservable(this);
	}

	onArrive(): void {
		this.appearing.init();
	}

	openCongratsBuyNovatar = (transactionHash: string): void => {
		this.congratsTransactionHash = transactionHash;
		this.isCongratsOpen = true;
	};

	closeCongratsBuyNovatar = (): void => {
		this.congratsTransactionHash = null;
		this.isCongratsOpen = false;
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
}
