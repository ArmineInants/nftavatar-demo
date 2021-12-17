import React from 'react';
import { observer } from 'mobx-react-lite';

import { ContentLayout } from 'components/layout/contentLayout/ContentLayout';
import { ERoute } from 'enum/route';
import styles from 'components/pages/cabinet/transactions/CabinetTransactions.module.scss';
import { langService } from 'services/LangService';
// import { EAsyncState } from 'enum/async';
// import { TransactionList } from 'components/pages/cabinet/transactions/transactionList/TransactionList';
// import { Pagination } from 'components/common/Pagination/Pagination';
// import { BackdropLoader } from 'components/common/Loader/BackdropLoader/BackdropLoader';
// import { NotFoundBanner } from 'components/common/NotFoundBanner/NotFoundBanner';
// import { Button } from 'components/common/buttons/Button/Button';
// import { controller } from 'controllers/RootController';
// import bigHourseIcon from 'static/icons/Temp/BigHourseIcon.svg';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';

export const CabinetTransactions: React.FC = observer(() => {
	// const {
	// 	transactions,
	// 	totalPages,
	// 	totalItems,
	// 	page,
	// 	getTransactionsState,
	// 	getTransactionsByPaginate,
	// 	loadMore,
	// } = controller.transactions;

	// if (totalPages === null || page === null) return null;

	// const handleChangePage = (page: number) => {
	// 	window.scrollTo({ top: 0 });
	// 	getTransactionsByPaginate(page);
	// };

	return (
		<ConstrainedBox>
			<ContentLayout
				title={langService.getTranslationByPath('pages', 'transactions', 'title')}
				breadcrumbs={[
					{
						text: langService.getTranslationByPath('pages', 'main', 'title'),
						link: ERoute.Main,
					},
					{
						text: langService.getTranslationByPath('pages', 'profile', 'title'),
						link: ERoute.Cabinet,
					},
					{
						text: langService.getTranslationByPath('pages', 'transactions', 'title'),
					},
				]}
				wrapperClass={styles['transactions']}
			>
				{/* {getTransactionsState === EAsyncState.PENDING && <BackdropLoader />}
				{Number(totalItems) > 0 ? (
					<>
						<TransactionList transactions={transactions} />
						{totalPages !== page && (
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
						/>
					</>
				) : (
					<NotFoundBanner
						icon={<img src={bigHourseIcon} alt="Hourse" />}
						title={langService.getTranslationByPath('transactions', 'noTransactions')}
						subtitle={langService.getTranslationByPath(
							'transactions',
							'noTransactionsSubtitle'
						)}
					/>
				)} */}
			</ContentLayout>
		</ConstrainedBox>
	);
});
