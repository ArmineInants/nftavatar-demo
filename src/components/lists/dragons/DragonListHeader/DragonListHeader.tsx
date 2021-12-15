import { observer } from 'mobx-react-lite';
import { DragonSearch } from 'components/lists/dragons/DragonListHeader/DragonSearch/DragonSearch';
import { DragonSort } from 'components/lists/dragons/DragonListHeader/DragonSort/DragonSort';
import { DragonFilterContainer } from 'components/lists/dragons/DragonListHeader/DragonFilter/DragonFilterContainer';
import { DragonGoalPicker } from 'components/lists/dragons/DragonListHeader/DragonGoalPicker/DragonGoalPicker';
import { EDragonListType, EDragonSort, EDragonType } from 'interfaces/Dragon';
import { abbreviateNumber } from 'utils/numbers';
import { getSortByParams } from 'utils/getSortByParams';
import cx from 'classnames';
import { DragonListController } from 'controllers/dragon/DragonListController';
import style from 'components/lists/dragons/DragonListHeader/DragonListHeader.module.scss';
import { EDragonStatus } from 'enum/DragonStatus';

interface IDragonListHeaderProps {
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
	disabledTypeList?: EDragonType[];
	dragonListType?: EDragonListType;
}

const goalList = [EDragonStatus.Selling, EDragonStatus.Siring, EDragonStatus.None];

export const DragonListHeader: React.FC<IDragonListHeaderProps> = observer(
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
		disabledTypeList,
		dragonListType = EDragonListType.DEFAULT,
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
							<DragonFilterContainer
								isTypeAndAttributesVisible={isTypeAndAttributesVisible}
								isBattlesWonVisible={isBattlesWonVisible}
								isBirthdayVisible={isBirthdayVisible}
								isPriceVisible={isPriceVisible}
								disabledTypeList={disabledTypeList}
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
								{abbreviateNumber(listController.total)} dragons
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
