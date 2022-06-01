import { RootController } from 'controllers/RootController';
import { makeAutoObservable } from 'mobx';

export class LayoutController {
	root: RootController;
	isOnTop = false;
	isOpenedMenu = false;

	constructor(root: RootController) {
		this.root = root;
		makeAutoObservable(this);
	}

	setIsOnTop = (value: boolean): void => {
		this.isOnTop = value;
	};

	setIsOpenedMenu = (value: boolean): void => {
		this.isOpenedMenu = value;
	};
}
