import React from 'react';
import { observer } from 'mobx-react-lite';

import { ContentLayout } from 'components/layout/contentLayout/ContentLayout';
import { ERoute } from 'enum/route';
import styles from 'components/pages/cabinet/transactions/CabinetTransactions.module.scss';
import { TransactionList } from 'components/pages/cabinet/transactions/transactionList/TransactionList';
import { Button } from 'components/common/buttons/Button/Button';
import { controller } from 'controllers/RootController';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { Link } from 'react-router-dom';

export const CabinetTransactions: React.FC = observer(() => {
	const { getTransactions } = controller.transactions;
	const totalItems = getTransactions.length;

	return (
		<ConstrainedBox boxClass={styles.box}>
			<ContentLayout
				title={
					getTransactions.length > 0 ? (
						<span>
							Transactions <span className={styles.count}>{totalItems}</span>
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
					<>
						<TransactionList transactions={getTransactions} />
					</>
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
