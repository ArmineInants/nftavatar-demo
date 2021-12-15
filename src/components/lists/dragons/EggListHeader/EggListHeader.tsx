import { observer } from 'mobx-react-lite';
import { EggFilterContainer } from 'components/lists/dragons/EggListHeader/EggFilter/EggFilterContainer';
// import { abbreviateNumber } from 'utils/numbers';
import cx from 'classnames';
import style from 'components/lists/dragons/DragonListHeader/DragonListHeader.module.scss';
import { DragonListController } from 'controllers/dragon/DragonListController';
import { EDragonListType, EDragonSort } from 'interfaces/Dragon';
import { DragonSearch } from 'components/lists/dragons/DragonListHeader/DragonSearch/DragonSearch';
import { DragonGoalPicker } from 'components/lists/dragons/DragonListHeader/DragonGoalPicker/DragonGoalPicker';
import { EDragonStatus } from 'enum/DragonStatus';
import { DragonSort } from 'components/lists/dragons/DragonListHeader/DragonSort/DragonSort';
import { getSortByParams } from 'utils/getSortByParams';

interface IEggListHeaderProps {
	listController: DragonListController;
	isCounterVisible?: boolean;
	isFilterVisible?: boolean;
	isGoalVisible?: boolean;
	isTypeAndAttributesVisible?: boolean;
	isBattlesWonVisible?: boolean;
	isBirthdayVisible?: boolean;
	isPriceVisible?: boolean;
	isSearchVisible?: boolean;
	isSortVisible?: boolean;
	isShowSortLabelOnMobile?: boolean;
	isSortAndGoalInRowOnMobile?: boolean;
	dragonListType?: EDragonListType;
}

const goalList = [EDragonStatus.Selling, EDragonStatus.None];

export const EggListHeader: React.FC<IEggListHeaderProps> = observer(
	({
		listController,
		isCounterVisible = true,
		isFilterVisible = true,
		isGoalVisible = true,
		isTypeAndAttributesVisible = true,
		isBattlesWonVisible = true,
		isBirthdayVisible = true,
		isPriceVisible = true,
		isSearchVisible = true,
		isSortVisible = true,
		isShowSortLabelOnMobile = true,
		isSortAndGoalInRowOnMobile = false,
		dragonListType = EDragonListType.MARKETPLACE_EGGS,
	}) => {
		return (
			<div className={style.dragonListHeader}>
				{isFilterVisible && isSearchVisible && (
					<div
						className={cx(
							style.dragonListHeaderRow,
							style.dragonListHeaderRowReversed,
							style.dropdownsAndSearch
						)}
						id={'dragon_smart_list_filter_container'}
					>
						{isFilterVisible && (
							<EggFilterContainer
								isPriceVisible={isPriceVisible}
								listController={listController}
							/>
						)}
						{isSearchVisible && (
							<DragonSearch
								search={listController.draftParams.search || ''}
								onSearch={listController.search}
							/>
						)}
					</div>
				)}
				{isCounterVisible && (
					<div
						className={cx(
							style.dragonListHeaderRow,
							style.dragonListHeaderGoalSortWrapper,
							isSortAndGoalInRowOnMobile && style.inRowOnMobile
						)}
					>
						<div className={style.dragonListHeaderGoalCounter}>
							<label
								className={cx({
									'moon-font-color': true,
									[style.dragonCounter]: true,
								})}
							>
								{/* {abbreviateNumber(listController.total)} eggs */}
								Eggs left - 1000 from 10 000 eggs
							</label>
							{isGoalVisible && (
								<DragonGoalPicker
									listController={listController}
									goalList={goalList}
								/>
							)}
						</div>
						{isSortVisible && (
							<DragonSort
								currentSortDirection={listController.params.sortDirection}
								sortBy={getSortByParams(dragonListType)}
								currentSort={listController.params.sortBy || EDragonSort.PRICE}
								onSortChange={listController.sortChange}
								isShowLabelOnMobile={isShowSortLabelOnMobile}
							/>
						)}
					</div>
				)}
			</div>
		);
	}
);
