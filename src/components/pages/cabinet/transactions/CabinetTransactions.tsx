import React from 'react';
import { observer } from 'mobx-react-lite';
import { Link } from 'react-router-dom';

import { ContentLayout } from 'components/layout/contentLayout/ContentLayout';
import { ERoute } from 'enum/route';
import { EAsyncState } from 'enum/async';
import { Button } from 'components/common/buttons/Button/Button';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { controller } from 'controllers/RootController';

import { TransactionList } from './transactionList/TransactionList';
import styles from './CabinetTransactions.module.scss';

export const CabinetTransactions: React.FC = observer(() => {
	const {
		getTransactions,
		totalItems,
		totalPages,
		page,
		transactionsState,
		getTransactionsByPaginate,
	} = controller.transactions;

	const handlePageChange = (pageNumber: number) => {
		window.scrollTo({ top: 0 });
		getTransactionsByPaginate(pageNumber);
	};

	return (
		<ConstrainedBox boxClass={styles.box}>
			<ContentLayout
				title={
					totalItems > 0 ? (
						<span>
							Transactions
							{/* <span className={styles.count}>{totalItems}</span> */}
						</span>
					) : (
						''
					)
				}
				breadcrumbs={[
					{
						text: 'Home page',
						link: ERoute.Main,
					},
					{
						text: 'Transactions',
					},
				]}
				wrapperClass={styles['transactions']}
			>
				{totalItems > 0 ? (
					<TransactionList
						transactions={getTransactions}
						pageCount={totalPages}
						currentPage={page}
						onPageChange={handlePageChange}
						isLoading={transactionsState === EAsyncState.PENDING}
					/>
				) : (
					<div className={styles.noContentWrapper}>
						<h1>Transactions</h1>
						<p className={'body-font-20'}>
							Start from the home page to find and buy a Novatar
						</p>
						<Link to={ERoute.Main}>
							<Button onClick={() => ''} elevation={false} width={183} height={48}>
								go to home page
							</Button>
						</Link>
					</div>
				)}
			</ContentLayout>
		</ConstrainedBox>
	);
});
