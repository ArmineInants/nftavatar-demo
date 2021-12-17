import { EAsyncState } from 'enum/async';
import { makeAutoObservable } from 'mobx';

export class TestController {
	transactionResult: any = null;
	exampleTransactionState: EAsyncState = EAsyncState.IDLE;

	constructor() {
		makeAutoObservable(this);
	}

	// eslint-disable-next-line
	runTestBattle = async (dragonA: string, dragonB: string): Promise<void> => {
		try {
			this.exampleTransactionState = EAsyncState.PENDING;
			this.exampleTransactionState = EAsyncState.SUCCESS;
			//this.transactionResult = transactionResult;
		} catch (e) {
			console.error(e);
			this.exampleTransactionState = EAsyncState.ERROR;
		}
	};

	runDragonPickExample = async (): Promise<void> => {
		try {
			//const pickedDragonId = await this.dragonInventory.pickDragon({});
		} catch (e) {}
	};
}

export const testController = new TestController();
