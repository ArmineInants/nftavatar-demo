import React from 'react';

import { ITransaction } from 'interfaces/Transaction';
import { Pagination } from 'components/common/Pagination/Pagination';
import { BackdropLoader } from 'components/common/Loader/BackdropLoader/BackdropLoader';
import { TransactionItem } from 'components/pages/cabinet/transactions/transactionItem/TransactionItem';
import styles from './TransactionList.module.scss';

interface TransactionListProps {
	transactions: ITransaction[];
	pageCount: number;
	currentPage: number;
	onPageChange: (pageNumber: number) => void;
	isLoading: boolean;
}

export const TransactionList: React.FC<TransactionListProps> = ({
	transactions,
	pageCount,
	currentPage,
	onPageChange,
  isLoading,
}) => {
	return (
		<div className={styles['transaction-list']}>
			{isLoading && (
				<div className={styles.loaderWrapper}>
					<BackdropLoader className={styles.loader} />
				</div>
			)}
			{transactions.map((transaction) => (
				<TransactionItem
					key={`${transaction.tnxHash}-${transaction.index}`}
					transaction={transaction}
				/>
			))}
			<Pagination
				pageCount={pageCount}
				currentPage={currentPage}
				onPageChange={onPageChange}
				className={styles.pagination}
			/>
		</div>
	);
};
