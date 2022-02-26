import React from 'react';

import { ITransaction } from 'interfaces/Transaction';
import { TransactionItem } from 'components/pages/cabinet/transactions/transactionItem/TransactionItem';
import styles from 'components/pages/cabinet/transactions/transactionList/TransactionList.module.scss';

interface TransactionListProps {
	transactions: ITransaction[];
}

export const TransactionList: React.FC<TransactionListProps> = ({ transactions }) => {
	return (
		<div className={styles['transaction-list']}>
			{transactions.map((transaction) => (
				<TransactionItem key={transaction?.tnxHash} transaction={transaction} />
			))}
		</div>
	);
};
