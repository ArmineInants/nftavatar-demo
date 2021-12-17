import { apiController } from 'controllers/ApiController';
import { RootController } from 'controllers/RootController';
import { PaginateController } from 'controllers/util/PaginateController';
import { EAsyncState } from 'enum/async';
import { ITransaction } from 'interfaces/Transaction';
import { action, makeObservable, observable } from 'mobx';

const TRANSACTIONS_LIMIT = 10;
// const SORT_BY = 'date';
// const SORT_DIRECTION = 'DESC';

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
		});
	}

	getTransactionsByPaginate = async (page: number): Promise<void> => {
		this.page = page;
		await this.load(false);
	};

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
			// const from = TRANSACTIONS_LIMIT * ((this.page || 1) - 1);
			// const result: any = await apiController.getTransactionsByPaginate(
			// 	from,
			// 	TRANSACTIONS_LIMIT,
			// 	SORT_BY,
			// 	SORT_DIRECTION
			// );

			if (append) {
				// this.transactions = this.transactions.concat(result.data.result);
			} else {
				// this.transactions = result.data.result;
			}

			// this.totalItems = result.data.totalItems;

			// this.setTotalPages(result.data.totalItems);

			this.getTransactionsState = EAsyncState.IDLE;
		} catch (e) {
			this.getTransactionsState = EAsyncState.ERROR;
		}
	};
}
