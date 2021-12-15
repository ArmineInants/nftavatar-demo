import { makeAutoObservable } from 'mobx';
import { RootController } from 'controllers/RootController';
import { apiController } from 'controllers/ApiController';
import { EAsyncState } from 'enum/async';
import { ILatestUpdate } from 'interfaces/LatestUpdate';

export class LatestUpdatesController {
	root: RootController;

	updates: ILatestUpdate[] = [];
	getLatestUpdatesState: EAsyncState = EAsyncState.IDLE;

	constructor(root: RootController) {
		this.root = root;

		makeAutoObservable(this);
	}

	getLatestUpdates = async (): Promise<void> => {
		this.getLatestUpdatesState = EAsyncState.PENDING;

		try {
			const result = await apiController.getLatestUpdates();

			this.updates = result.data;

			if (this.updates.length === 0) {
				throw new Error();
			}

			this.getLatestUpdatesState = EAsyncState.IDLE;
		} catch (e) {
			this.getLatestUpdatesState = EAsyncState.ERROR;
		}
	};
}
