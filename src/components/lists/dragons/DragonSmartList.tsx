import React from 'react';
import { observer } from 'mobx-react-lite';
import cx from 'classnames';

import style from 'components/lists/dragons/DragonSmartList.module.scss';

import { Pagination } from 'components/common/Pagination/Pagination';
import { Button } from 'components/common/buttons/Button/Button';
import { BackdropLoader } from 'components/common/Loader/BackdropLoader/BackdropLoader';
import { Loader } from 'components/common/Loader/Loader';

import { DragonList, IAdditionalAction } from 'components/lists/dragons/DragonList/DragonList';
import { EggList } from 'components/lists/dragons/EggList/EggList';

import { DragonListNoResults } from 'components/lists/dragons/DragonListNoResults/DragonListNoResults';

import { DragonListController } from 'controllers/dragon/DragonListController';

import { EDragonListMode, EDragonSmartListTheme } from 'enum/dragonList';
import { EDragonStatus } from 'enum/DragonStatus';
import { EAsyncState } from 'enum/async';

import { EDragonListType, EDragonType } from 'interfaces/Dragon';

import { langService } from 'services/LangService';
import { DragonListHeader } from './DragonListHeader/DragonListHeader';
import { EggListHeader } from './EggListHeader/EggListHeader';
//

interface IDragonSmartListProps {
	listController: DragonListController;
	theme?: EDragonSmartListTheme;
	onCardClick?: (dragonId: string) => void;
	onCardActionClick?: (dragonId: string, dragonStatus: EDragonStatus) => void;
	onCardActionHover?: (dragonId: string, dragonStatus: EDragonStatus) => void;
	firstItemComponent?: React.ReactNode;
	isCounterVisible?: boolean;
	isFilterVisible?: boolean;
	isGoalVisible?: boolean;
	isTypeAndAttributesVisible?: boolean;
	isBattlesWonVisible?: boolean;
	isBirthdayVisible?: boolean;
	isPriceVisible?: boolean;
	isSearchVisible?: boolean;
	isSortVisible?: boolean;
	isPaginationVisible?: boolean;
	isLoadMoreVisible?: boolean;
	isBackdropLoaderVisible?: boolean;
	isFightDragonSelect?: boolean;
	isDragonIdShown?: boolean;
	isShowDragonTypeLabel?: boolean;
	isShowDragonBattleWins?: boolean;
	isShowDragonRequestsCount?: boolean;
	isShowSortLabelOnMobile?: boolean;
	isSortAndGoalInRowOnMobile?: boolean;
	dragonListWrapperClass?: string;
	dragonListItemClass?: string;
	dragonActionBadgeClassName?: string;
	disabledTypeList?: EDragonType[];
	dragonListAdditionalActions?: IAdditionalAction[];
	dragonListType?: EDragonListType;
	noResultsComponent?: React.ReactNode;
	isDummy?: boolean;
}

export const DragonSmartList: React.FC<IDragonSmartListProps> = observer((props) => {
	const {
		listController,
		onCardClick,
		onCardActionClick,
		onCardActionHover,
		theme = EDragonSmartListTheme.FULL,
		isPaginationVisible = true,
		isLoadMoreVisible = true,
		isBackdropLoaderVisible = false,
		isFightDragonSelect = false,
		isDragonIdShown,
		isShowDragonTypeLabel,
		isShowDragonBattleWins,
		isShowDragonRequestsCount,
		dragonListWrapperClass,
		dragonListItemClass,
		dragonListAdditionalActions,
		dragonActionBadgeClassName,
		noResultsComponent,
		isDummy,
		children,
	} = props;

	const dragons = listController.dragons;
	const eggs = listController.eggs;
	const mode = listController.listMode;
	// TODO: Uncomment when results is none
	// const isNoResults =
	// 	!listController.total &&
	// 	(listController.state === EAsyncState.SUCCESS ||
	// 		listController.state === EAsyncState.ERROR);
	const isNoResults = true;

	const handleChangePage = (page: number) => {
		listController.changePage(page);
	};
	// TODO: uncomment when eggs released
	//const listControllerState = listController.state;
	const listControllerState: any = EAsyncState.IDLE;
	return (
		<div className={style.dragonSmartListWrapper}>
			{mode === EDragonListMode.EGGS ? (
				<EggListHeader {...props} />
			) : (
				<DragonListHeader {...props} />
			)}

			{/* удалить пропс и проверку когда уберется заглушка */}
			{isDummy ? (
				<></>
			) : (
				/*<div className={style.dummyList}>
					<div>
						<EggStubCard type={EEggType.Random} />
					</div>
					<div>
						<EggStubCard type={EEggType.Legendary} />
					</div>
					<div>
						<EggStubCard type={EEggType.Epic} />
					</div>
					<div>
						<EggStubCard />
					</div>
				</div>*/
				<React.Fragment>
					{listControllerState === EAsyncState.PENDING &&
						(isBackdropLoaderVisible ? (
							<BackdropLoader />
						) : (
							<div className={style.loaderWrapper}>
								<Loader />
							</div>
						))}

					{isNoResults && (
						<div
							className={cx(
								listControllerState === EAsyncState.PENDING && style.transparent
							)}
						>
							{noResultsComponent ? noResultsComponent : <DragonListNoResults />}
						</div>
					)}
					{!isNoResults && (
						<div className={style.dragonListSection}>
							{listController.listMode === EDragonListMode.DRAGONS ? (
								<DragonList
									theme={theme}
									items={dragons}
									onDragonClick={onCardClick}
									onDragonActionClick={
										onCardActionClick || listController.onCardActionClick
									}
									onDragonActionHover={
										onCardActionHover || listController.onCardActionHover
									}
									onDragonLike={
										theme === EDragonSmartListTheme.FULL
											? listController.onDragonLike
											: undefined
									}
									listWrapperClass={dragonListWrapperClass}
									listItemClass={dragonListItemClass}
									additionalActions={dragonListAdditionalActions}
									dragonActionBadgeClassName={dragonActionBadgeClassName}
									isFightDragonSelect={isFightDragonSelect}
									isShowDragonTypeLabel={isShowDragonTypeLabel}
									isShowDragonBattleWins={isShowDragonBattleWins}
									isShowDragonRequestsCount={isShowDragonRequestsCount}
									isIdShown={isDragonIdShown}
								>
									{listController.params.page === 1 ? children : null}
								</DragonList>
							) : (
								<EggList
									theme={theme}
									items={eggs}
									onEggClick={onCardClick}
									onDragonActionClick={
										onCardActionClick || listController.onCardActionClick
									}
									onDragonActionHover={
										onCardActionHover || listController.onCardActionHover
									}
									listWrapperClass={dragonListWrapperClass}
									listItemClass={dragonListItemClass}
									dragonActionBadgeClassName={dragonActionBadgeClassName}
									isFightDragonSelect={isFightDragonSelect}
									isShowDragonTypeLabel={isShowDragonTypeLabel}
									isShowDragonBattleWins={isShowDragonBattleWins}
									isShowDragonRequestsCount={isShowDragonRequestsCount}
									isIdShown={isDragonIdShown}
								>
									{listController.params.page === 1 ? children : null}
								</EggList>
							)}
						</div>
					)}
					{!isNoResults && (
						<>
							{isLoadMoreVisible &&
								listController.getTotalPages() !== listController.params.page && (
									<div className={style.loadMoreSection}>
										<Button
											onClick={listController.loadMore}
											fullWidth={true}
											elevation={false}
											buttonType={'dark'}
										>
											{langService.getTranslationByPath('common', 'loadMore')}
										</Button>
									</div>
								)}
							{isPaginationVisible && (
								<div className={cx(style.paginationSection, 'hidden-mobile')}>
									<Pagination
										currentPage={
											listController.params.page
												? listController.params.page
												: 1
										}
										pageCount={listController.getTotalPages()}
										onPageChange={handleChangePage}
									/>
								</div>
							)}
						</>
					)}
				</React.Fragment>
			)}
		</div>
	);
});
