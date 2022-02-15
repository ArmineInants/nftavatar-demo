import { makeAutoObservable } from 'mobx';

export class HomeVideoController {
	isOpenedVideoModal = false;
	videoType = 'main';

	constructor() {
		makeAutoObservable(this);
	}

	openVideoModal = (type?: 'main' | 'times'): void => {
		this.videoType = type || 'main';
		this.isOpenedVideoModal = true;
	};

	closeVideoModal = (): void => {
		this.isOpenedVideoModal = false;
	};
}
