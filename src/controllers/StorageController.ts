import { RootController } from 'controllers/RootController';

export class StorageController {
	root: RootController;
	storage: { [key: string]: string } = {};

	constructor(root: RootController) {
		this.root = root;
	}
	checkLocalStorage = () => {
		try {
			return !!window['localStorage'];
		} catch (e) {
			return false;
		}
	};

	getItem = (key: string): string | null => {
		if (!this.checkLocalStorage()) {
			return !!this.storage[key] ? this.storage[key] : null;
		}
		return window.localStorage.getItem(key);
	};

	setItem = (key: string, value: string): void => {
		if (!this.checkLocalStorage()) {
			this.storage[key] = value;
			return;
		}
		window.localStorage.setItem(key, value);
	};

	removeItem = (key: string): void => {
		if (!this.checkLocalStorage()) {
			if (this.storage[key]) {
				delete this.storage[key];
			}
			return;
		}
		window.localStorage.removeItem(key);
	};
}
