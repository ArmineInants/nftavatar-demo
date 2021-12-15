import { makeAutoObservable } from 'mobx';

export class HomeVideoController {
	isOpenedVideoModal = false;

	constructor() {
		makeAutoObservable(this);
	}

	openVideoModal = (): void => {
		this.isOpenedVideoModal = true;
	};

	closeVideoModal = (): void => {
		this.isOpenedVideoModal = false;
	};
}
