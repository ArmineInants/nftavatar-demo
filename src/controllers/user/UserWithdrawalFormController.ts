import { makeAutoObservable, reaction } from 'mobx';
import { RootController } from 'controllers/RootController';

export class UserWithdrawalFormController {
	root: RootController;

	isPossibleTransfer = false;

	constructor(root: RootController) {
		this.root = root;
		makeAutoObservable(this);

		reaction(
			() => this.root.gasCost,
			() => this.validate()
		);
		reaction(
			() => this.root.currentUser.balance,
			() => this.validate()
		);
	}

	validate = (): void => {
		if (
			this.root.currentUser.balance.currentEth === null ||
			this.root.currentUser.balance.withdrawGasFee === null
		) {
			this.isPossibleTransfer = false;
			return;
		}

		const gas = this.root.currentUser.balance.withdrawGasFee;
		this.isPossibleTransfer =
			this.root.currentUser.balance.currentEth !== null &&
			gas !== null &&
			this.root.currentUser.balance.currentEth - gas > 0;
	};
}
