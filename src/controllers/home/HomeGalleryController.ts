import { makeAutoObservable } from 'mobx';

export class HomeGalleryController {
	isOpenedGalleryModal = false;
	currentImage = 1;

	constructor() {
		makeAutoObservable(this);
	}

	openGalleryModal = (): void => {
		this.isOpenedGalleryModal = true;
	};

	closeGalleryModal = (): void => {
		this.isOpenedGalleryModal = false;
	};
}
