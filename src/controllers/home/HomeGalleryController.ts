import { makeAutoObservable } from 'mobx';

export class HomeGalleryController {
	isOpenedGalleryModal = false;
	currentImage = 1;
	imagesList = {};

	constructor() {
		makeAutoObservable(this);
	}

	openGalleryModal = (): void => {
		this.isOpenedGalleryModal = true;
	};

	closeGalleryModal = (): void => {
		this.isOpenedGalleryModal = false;
	};

	setImagesList = (images: any): void => {
		this.imagesList = images;
	};

	setCurrentImage = (image: number): void => {
		this.currentImage = image;
	};
}
