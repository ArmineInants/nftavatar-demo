import React from 'react';
import { observer } from 'mobx-react-lite';

import { ContentLayout } from 'components/layout/contentLayout/ContentLayout';
import { ERoute } from 'enum/route';
import styles from 'components/pages/cabinet/transactions/CabinetTransactions.module.scss';
// import { langService } from 'services/LangService';
// import { EAsyncState } from 'enum/async';
import { TransactionList } from 'components/pages/cabinet/transactions/transactionList/TransactionList';
// import { Pagination } from 'components/common/Pagination/Pagination';
// import { BackdropLoader } from 'components/common/Loader/BackdropLoader/BackdropLoader';
// import { NotFoundBanner } from 'components/common/NotFoundBanner/NotFoundBanner';
import { Button } from 'components/common/buttons/Button/Button';
import { controller } from 'controllers/RootController';
// import bigHourseIcon from 'static/icons/Temp/BigHourseIcon.svg';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { Link } from 'react-router-dom';
// import { EEntityType } from 'enum/entity';

export const CabinetTransactions: React.FC = observer(() => {
	const {
		transactions,
		// totalPages,
		totalItems,
		// page,
		// getTransactionsState,
		// getTransactionsByPaginate,
		// loadMore,
	} = controller.transactions;
	// const totalItems = 2;
	// const transactions = [
	// 	{
	// 		date: 0,
	// 		gender: 'male',
	// 		txHash: 'as',
	// 		params: [{
	// 			id: '101',
	// 			type: EEntityType.ADULT,
	// 			name: '',
	// 			profession: 'doctor',
	// 			avatar: '',
	// 		}],
	// 	},
	// 	{
	// 		date: 0,
	// 		gender: 'male',
	// 		txHash: 'ad',
	// 		params: [{
	// 			id: '100',
	// 			type: EEntityType.ADULT,
	// 			name: '',
	// 			profession: 'doctor',
	// 			avatar: '',
	// 		}],
	// 	}
	// ]

	// if (totalPages === null || page === null) return null;

	// const handleChangePage = (page: number) => {
	// 	window.scrollTo({ top: 0 });
	// 	getTransactionsByPaginate(page);
	// };

	return (
		<ConstrainedBox boxClass={styles.box}>
			<ContentLayout
				title={
					Number(totalItems) > 0 ? (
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
				{/* {getTransactionsState === EAsyncState.PENDING && <BackdropLoader />} */}
				{Number(totalItems) > 0 ? (
					<>
						<TransactionList transactions={transactions} />
						{/* {totalPages !== page && (
							<div className={styles['transactions__load-more']}>
								<Button
									onClick={loadMore}
									elevation={false}
									fullWidth
									buttonType={'dark'}
								>
									{langService.getTranslationByPath('common', 'loadMore')}
								</Button>
							</div>
						)}
						<Pagination
							className="hidden-mobile"
							pageCount={totalPages}
							onPageChange={handleChangePage}
							currentPage={page}
						/> */}
					</>
				) : (
					<div className={styles.noContentWrapper}>
						<h1>Transactions</h1>
						<p className={'body-font-20'}>
							Start from the home page to find and buy a Novatar
						</p>
						<Link to={ERoute.Main}>
							<Button onClick={() => ''} elevation={false} widht={183} height={48}>
								go to home page
							</Button>
						</Link>
					</div>
				)}
			</ContentLayout>
		</ConstrainedBox>
	);
});
