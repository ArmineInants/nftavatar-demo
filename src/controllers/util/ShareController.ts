import { makeAutoObservable } from 'mobx';

import { RootController } from 'controllers/RootController';

import { EEntityType } from 'enum/entity';

import { getEntityUrl } from 'utils/url';
import { copyToClipboard } from 'utils/copyToClipboard';
import { langService } from 'services/LangService';
import { isCoinbaseBrowser } from 'utils/browser';

export class ShareController {
	root: RootController;

	entity: { type: EEntityType; id: string } | null = null;

	constructor(root: RootController) {
		this.root = root;
		makeAutoObservable(this);
	}

	openShare = (entityType: EEntityType, id?: string | null): void => {
		if (!id) return;
		this.entity = { type: entityType, id };
	};

	getUrl = (): string => {
		if (!this.entity) {
			throw new Error('Incorrect url');
		}
		return window.location.host + getEntityUrl(this.entity.type, this.entity.id);
	};

	closeShare = (): void => {
		this.entity = null;
	};

	onCopy = async (): Promise<boolean> => {
		try {
			const url = this.getUrl();
			await copyToClipboard(url);
			return true;
		} catch (e) {
			return false;
		}
	};

	copyContactUsMail = (): void => {
		if (!isCoinbaseBrowser()) return;

		copyToClipboard(langService.getTranslationByPath('variable', 'contactUsEmail'));

		this.root.toast.makeToast(langService.getTranslationByPath('notifications', 'copied'));
	};
}
