import { makeAutoObservable } from 'mobx';
import { RootController } from 'controllers/RootController';
import { EAsyncState } from 'enum/async';
import axios from 'axios';

export class DocumentsController {
	root: RootController;

	privacyPolicy = '';
	termsOfUse = '';
	getDocumentsState: EAsyncState = EAsyncState.IDLE;

	constructor(root: RootController) {
		this.root = root;
		makeAutoObservable(this);
	}

	getPrivacyPolicy = async (): Promise<void> => {
		this.getDocumentsState = EAsyncState.PENDING;
		try {
			const result = await axios.get('/PrivacyPolicy.md');
			this.privacyPolicy = result.data;
			this.getDocumentsState = EAsyncState.IDLE;
		} catch (e) {
			this.getDocumentsState = EAsyncState.ERROR;
		}
	};

	getTermsOfUse = async (): Promise<void> => {
		this.getDocumentsState = EAsyncState.PENDING;
		try {
			const result = await axios.get('/TermsOfUse.md');
			this.termsOfUse = result.data;
			this.getDocumentsState = EAsyncState.IDLE;
		} catch (e) {
			this.getDocumentsState = EAsyncState.ERROR;
		}
	};
}
