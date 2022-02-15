import { makeAutoObservable } from 'mobx';

export class HomeVideoController {
	isOpenedVideoModal = false;
	videoType = 'main';

	constructor() {
		makeAutoObservable(this);
	}

	openVideoModal = (type?: 'main' | 'times'): void => {
		this.isOpenedVideoModal = true;
		this.videoType = type || 'main';
	};

	closeVideoModal = (): void => {
		this.isOpenedVideoModal = false;
	};
}
