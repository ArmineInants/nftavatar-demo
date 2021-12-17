import { makeAutoObservable } from 'mobx';
import { RootController } from 'controllers/RootController';
import { apiController } from 'controllers/ApiController';
import { EAsyncState } from 'enum/async';
import { UserWithdrawalFormController } from 'controllers/user/UserWithdrawalFormController';
import { langService } from 'services/LangService';
import { web3Controller } from 'controllers/Web3Controller';
import { commonNetworkError } from 'utils/errorHandler';

export class UserWithdrawalController {
	root: RootController;
	form: UserWithdrawalFormController;

	getBalanceState: EAsyncState = EAsyncState.PENDING;
	withdrawBalanceState: EAsyncState = EAsyncState.PENDING;
	isOpenedModal = false;

	constructor(root: RootController) {
		this.root = root;
		this.form = new UserWithdrawalFormController(root);

		makeAutoObservable(this);
	}

	getUserBalance = async (): Promise<void> => {
		this.getBalanceState = EAsyncState.PENDING;
		this.withdrawBalanceState = EAsyncState.PENDING;

		// try {
		// 	const data = await apiController.getUserBalance();

		// 	const currentEth = parseFloat(data.data.balance.currentEth);
		// 	if (currentEth < 0) {
		// 		this.root.currentUser.balance.currentEth = 0;
		// 	} else {
		// 		this.root.currentUser.balance.currentEth = currentEth;
		// 	}
		// 	this.root.currentUser.balance.totalEarned = parseFloat(data.data.balance.totalEarned);

		// 	this.root.currentUser.balance.withdrawGasFee = parseFloat(data.data.withdrawGasFee);

		// 	this.withdrawBalanceState = !data.data.status ? EAsyncState.IDLE : data.data.status;

		// 	this.getBalanceState = EAsyncState.IDLE;
		// } catch (e) {
		// 	this.withdrawBalanceState = EAsyncState.IDLE;
		// 	this.root.currentUser.balance = {
		// 		currentEth: null,
		// 		totalEarned: null,
		// 		withdrawGasFee: null,
		// 	};
		// }
	};

	withdrawalBalance = async (): Promise<void> => {
		if (!this.form.isPossibleTransfer) return;

		this.withdrawBalanceState = EAsyncState.PENDING;
		try {
			const balance = this.root.currentUser.balance.currentEth;
			if (balance === null) throw new Error('Balance is null');

			await apiController.withdrawalBalance();

			this.root.currentUser.balance.currentEth = 0;
			this.withdrawBalanceState = EAsyncState.IDLE;

			this.root.toast.makeToast(
				langService.getTranslationByPath('withdrawMoney', 'balanceSuccessfullyWithdrawn'),
				'success'
			);
		} catch (e) {
			this.withdrawBalanceState = EAsyncState.ERROR;
			commonNetworkError(e);
		}
	};

	openWithdrawalModal = (): void => {
		try {
			if (web3Controller.web3Inited) {
				this.form.validate();
				this.isOpenedModal = true;
			} else {
				web3Controller.needInit(async () => {
					await this.root.getCosts();
					this.form.validate();
					this.isOpenedModal = true;
				});
			}
		} catch (error) {
			this.isOpenedModal = false;
			this.root.toast.makeToast(
				langService.getTranslationByPath('errors', 'walletNotConnected'),
				'error'
			);
		}
	};

	closeWithdrawalModal = (): void => {
		this.isOpenedModal = false;
	};
}
