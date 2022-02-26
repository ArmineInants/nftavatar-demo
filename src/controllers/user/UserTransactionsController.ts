import { apiController } from 'controllers/ApiController';
import { controller, RootController } from 'controllers/RootController';
import { PaginateController } from 'controllers/util/PaginateController';
import { EAsyncState } from 'enum/async';
import { ITransaction } from 'interfaces/Transaction';
import { action, makeObservable, observable, toJS } from 'mobx';

const TRANSACTIONS_LIMIT = 100;
const SORT_BY = 'date';
const SORT_DIRECTION = 'DESC';

export class UserTransactionsController extends PaginateController {
	root: RootController;

	transactions: ITransaction[] = [];
	getTransactionsState: EAsyncState = EAsyncState.IDLE;

	constructor(root: RootController) {
		super();
		this.root = root;

		this.limit = TRANSACTIONS_LIMIT;

		makeObservable(this, {
			transactions: observable,
			getTransactionsState: observable,
			getTransactionsByPaginate: action,
			totalItems: observable,
		});
	}

	getTransactionsByPaginate = async (page: number): Promise<void> => {
		this.page = page;
		await this.load(false);
	};

	get getTransactions() {
		return toJS(this.transactions);
	}

	loadMore = async (): Promise<void> => {
		this.page = (this.page || 1) + 1;
		await this.load(true);
	};

	setTotalPages = (totalItems: number): void => {
		this.totalPages = Math.ceil(totalItems / TRANSACTIONS_LIMIT);
	};

	clearTransactions = async () => {
		try {
			await apiController.clearUnreadTransactions();
			this.root.currentUser.unreadTransactions = 0;
		} catch (e) {
			console.error(e);
		}
	};

	load = async (append: boolean): Promise<void> => {
		this.getTransactionsState = EAsyncState.PENDING;

		try {
			const from = TRANSACTIONS_LIMIT * ((this.page || 1) - 1);
			const result: any = await apiController.getTransactionsByPaginate(
				from,
				TRANSACTIONS_LIMIT,
				SORT_BY,
				SORT_DIRECTION
			);

			const transactionsResponse = result.data.result?.data
				.filter((item: ITransaction) => !!item.data)
				.map((item: ITransaction) => {
					const itemData = JSON.parse(item.data);
					if (itemData.buyer !== itemData.to) {
						const { walletId } = controller.currentUser;
						if (itemData.buyer === walletId) {
							return { ...item, isReservedForAnotherUser: true };
						}
						if (itemData.to === walletId) {
							return { ...item, isReservedByAnotherUser: true };
						}
					}
					return item;
				});

			if (append) {
				this.transactions = this.transactions.concat(transactionsResponse);
			} else {
				this.transactions = transactionsResponse;
			}

			this.totalItems = result.data.next.total;

			this.setTotalPages(result.data.next.total);

			this.getTransactionsState = EAsyncState.IDLE;
		} catch (e) {
			this.getTransactionsState = EAsyncState.ERROR;
		}
	};
}
