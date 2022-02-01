import { EAsyncState } from 'enum/async';
import { makeAutoObservable } from 'mobx';

export class TestController {
	transactionResult: any = null;
	exampleTransactionState: EAsyncState = EAsyncState.IDLE;

	constructor() {
		makeAutoObservable(this);
	}

	// eslint-disable-next-line
	runTestBattle = async (NovatarA: string, NovatarB: string): Promise<void> => {
		try {
			this.exampleTransactionState = EAsyncState.PENDING;
			this.exampleTransactionState = EAsyncState.SUCCESS;
			//this.transactionResult = transactionResult;
		} catch (e) {
			console.error(e);
			this.exampleTransactionState = EAsyncState.ERROR;
		}
	};

	runNovatarPickExample = async (): Promise<void> => {
		try {
			//const pickedNovatarId = await this.NovatarInventory.pickNovatar({});
		} catch (e) {}
	};
}

export const testController = new TestController();
