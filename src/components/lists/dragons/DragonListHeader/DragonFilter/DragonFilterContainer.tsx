import React from 'react';
import { observer } from 'mobx-react-lite';
import cx from 'classnames';

import { dragonTypeCheckboxItems } from 'constants/dragonList';

import { Button } from 'components/common/buttons/Button/Button';
import { FilterIcon } from 'components/common/icons/FilterIcon';
import { Loader } from 'components/common/Loader/Loader';
import { DateRange } from 'components/common/inputs/DateRange/DateRange';

import style from 'components/lists/dragons/DragonListHeader/DragonFilter/DragonFilter.module.scss';
import { DragonFilterWrapper } from 'components/lists/dragons/DragonListHeader/DragonFilter/DragonFilterWrapper';
import { DragonRangeFilter } from 'components/lists/dragons/DragonListHeader/DragonFilter/DragonRangeFilter/DragonRangeFilter';
import { DragonTypeAndAttributesFilter } from 'components/lists/dragons/DragonListHeader/DragonFilter/DragonTypeAndAttributesFilter/DragonTypeAndAttributesFilter';

import { DragonFilterMobileModal } from 'components/modals/dragonFiltersMobileModal/DragonFilterMobileModal';

import { DragonListController } from 'controllers/dragon/DragonListController';

import { EDragonFilterType } from 'enum/dragonList';

import { langService } from 'services/LangService';

import { EDragonType, EParamFilterType } from 'interfaces/Dragon';

import { formatDate, formatSecToDate } from 'utils/formatDate';

const MIN_BIRTH_DAY_DATE = new Date(2021, 6, 1);

interface IDragonContainerProps {
	isTypeAndAttributesVisible?: boolean;
	isBattlesWonVisible?: boolean;
	isBirthdayVisible?: boolean;
	isPriceVisible?: boolean;
	disabledTypeList?: EDragonType[];
	listController: DragonListController;
}

export const DragonFilterContainer: React.FC<IDragonContainerProps> = observer(
	({
		listController,
		isTypeAndAttributesVisible,
		isBattlesWonVisible,
		isBirthdayVisible,
		isPriceVisible,
		disabledTypeList,
	}) => {
		const {
			applyFilter,
			reset,
			changeFilter,
			changeAttributes,
			changeWins,
			changeBirthday,
			changePrice,
			draftParams,
			params,
			openedFilter,
			toggleOpenedFilter,
			toggleOpenMobileFilters,
			getCountOfSelectedAttributes,
			isPossiblyChoosingLevels,
			getSelectedAttributes,
			priceRange,
			winsRange,
			lastWrongFocusedGeneLevel,
			resetLastWrongFocusedGeneLevel,
			accordionsState,
			setAccordionState,
			isMobileFiltersOpened,
		} = listController;
		const draftCurrentTypes = draftParams.typeFilter || [];
		const draftCurrentWinsFrom = draftParams.winsFrom;
		const draftCurrentWinsTo = draftParams.winsTo;
		const draftCurrentPriceFrom = draftParams.priceFrom;
		const draftCurrentPriceTo = draftParams.priceTo;

		const currentTypes = params.typeFilter || [];
		const currentWinsFrom = params.winsFrom;
		const currentWinsTo = params.winsTo;
		const currentBirthFrom = params.birthFrom;
		const currentBirthTo = params.birthTo;
		const currentPriceFrom = params.priceFrom;
		const currentPriceTo = params.priceTo;

		const countOfSelectedAttributes = getCountOfSelectedAttributes('all', 'clean');
		const typeAndAttributesFilterLabel =
			currentTypes.length > 0 || countOfSelectedAttributes > 0
				? langService.getTranslationText(
						(path) => path('marketplace', 'filter', 'typeAndAttributesSelected'),
						(t) => t('' + currentTypes.length, '' + countOfSelectedAttributes)
				  )
				: langService.getTranslationByPath('marketplace', 'filter', 'typeAndAttributes');
		const typeAndAttributesFilterFilled =
			currentTypes.length > 0 || countOfSelectedAttributes > 0;

		const birthdayFilterFilled = !!currentBirthFrom && !!currentBirthTo;

		const birthdayFilterLabel = birthdayFilterFilled
			? `${formatDate(
					// @ts-ignore
					formatSecToDate(currentBirthFrom).toDateString(),
					'dd.MM.yyyy'
					// @ts-ignore
			  )} - ${formatDate(formatSecToDate(currentBirthTo).toDateString(), 'dd.MM.yyyy')}`
			: langService.getTranslationByPath('marketplace', 'filter', 'birthday');

		const priceFilterLabel =
			priceRange !== null && (!!currentPriceFrom || !!currentPriceTo)
				? langService.getTranslationText(
						(path) => path('marketplace', 'filter', 'priceSelected'),
						(t) => t('' + (currentPriceFrom || 0), '' + currentPriceTo)
				  )
				: langService.getTranslationByPath('marketplace', 'sort', 'price');
		const priceFilterFilled = priceRange !== null && (!!currentPriceFrom || !!currentPriceTo);

		const battlesWonFilterLabel =
			winsRange !== null && (!!currentWinsFrom || !!currentWinsTo)
				? langService.getTranslationText(
						(path) => path('marketplace', 'filter', 'battlesSelected'),
						(t) => t('' + (currentWinsFrom || 0), '' + currentWinsTo)
				  )
				: langService.getTranslationByPath('marketplace', 'filter', 'battles');
		const battlesWonFilterFilled = winsRange !== null && (!!currentWinsFrom || !!currentWinsTo);

		const isFilterDirty =
			typeAndAttributesFilterFilled ||
			birthdayFilterFilled ||
			priceFilterFilled ||
			battlesWonFilterFilled;

		return (
			<div className={style.dragonFilterContainer}>
				<div
					className={cx({
						[style.dragonFilterZone]: true,
						[style.filterDirty]: isFilterDirty,
					})}
				>
					{isTypeAndAttributesVisible && (
						<div
							className={cx({
								[style.dragonFilterDropdownWrapper]: true,
								[style.forceShow]: typeAndAttributesFilterFilled,
							})}
						>
							<DragonFilterWrapper
								label={typeAndAttributesFilterLabel}
								onFilterSave={() => applyFilter(EParamFilterType.typeAndAttributes)}
								onFilterReset={() => reset(EParamFilterType.typeAndAttributes)}
								isOpened={openedFilter === EDragonFilterType.TYPE_ATTRIBUTES}
								onChangeOpenState={() =>
									toggleOpenedFilter(EDragonFilterType.TYPE_ATTRIBUTES)
								}
								isFilled={typeAndAttributesFilterFilled}
								onScroll={resetLastWrongFocusedGeneLevel}
								isBottomGradient
							>
								{!isMobileFiltersOpened && (
									<DragonTypeAndAttributesFilter
										items={dragonTypeCheckboxItems}
										selected={draftCurrentTypes}
										onSelect={changeFilter}
										isPossiblyChoosingLevels={isPossiblyChoosingLevels}
										changeAttributes={changeAttributes}
										getSelectedAttributes={getSelectedAttributes}
										lastWrongFocusedGeneLevel={lastWrongFocusedGeneLevel}
										accordionsState={accordionsState}
										setAccordionState={setAccordionState}
										disabledTypes={disabledTypeList}
									/>
								)}
							</DragonFilterWrapper>
						</div>
					)}

					{isPriceVisible && (
						<div
							className={cx({
								[style.dragonFilterDropdownWrapper]: true,
								[style.forceShow]: priceFilterFilled,
							})}
						>
							<DragonFilterWrapper
								label={priceFilterLabel}
								onFilterSave={() => applyFilter(EParamFilterType.price)}
								onFilterReset={() => reset(EParamFilterType.price)}
								isOpened={openedFilter === EDragonFilterType.PRICE}
								onChangeOpenState={() =>
									toggleOpenedFilter(EDragonFilterType.PRICE)
								}
								isFilled={priceFilterFilled}
								isDisabledButtons={!priceRange}
							>
								{!priceRange ? (
									<Loader />
								) : (
									<DragonRangeFilter
										min={priceRange.min}
										max={priceRange.max}
										currentRange={{
											min: draftCurrentPriceFrom
												? parseFloat(draftCurrentPriceFrom)
												: priceRange.min,
											max: draftCurrentPriceTo
												? parseFloat(draftCurrentPriceTo)
												: priceRange.max,
										}}
										defaultRange={{
											min: currentPriceFrom
												? parseFloat(currentPriceFrom)
												: priceRange.min,
											max: currentPriceTo
												? parseFloat(currentPriceTo)
												: priceRange.max,
										}}
										onChangedRange={changePrice}
										step={{
											forRange: 0.01,
											forTextField: 0.1,
										}}
										labels={{
											leftField: langService.getTranslationByPath(
												'marketplace',
												'filter',
												'minPrice'
											),
											rightField: langService.getTranslationByPath(
												'marketplace',
												'filter',
												'maxPrice'
											),
										}}
									/>
								)}
							</DragonFilterWrapper>
						</div>
					)}

					{isBattlesWonVisible && (
						<div
							className={cx({
								[style.dragonFilterDropdownWrapper]: true,
								[style.forceShow]: battlesWonFilterFilled,
							})}
						>
							<DragonFilterWrapper
								label={battlesWonFilterLabel}
								onFilterSave={() => applyFilter(EParamFilterType.wins)}
								onFilterReset={() => reset(EParamFilterType.wins)}
								isOpened={openedFilter === EDragonFilterType.BATTLES}
								onChangeOpenState={() =>
									toggleOpenedFilter(EDragonFilterType.BATTLES)
								}
								isFilled={battlesWonFilterFilled}
								isDisabledButtons={!winsRange}
							>
								{!winsRange ? (
									<Loader />
								) : (
									<DragonRangeFilter
										min={winsRange.min}
										max={winsRange.max}
										currentRange={{
											min: draftCurrentWinsFrom || winsRange.min,
											max: draftCurrentWinsTo || winsRange.max,
										}}
										defaultRange={{
											min: draftCurrentWinsFrom || winsRange.min,
											max: draftCurrentWinsTo || winsRange.max,
										}}
										onChangedRange={changeWins}
										step={{
											forRange: 1,
											forTextField: 1,
										}}
										labels={{
											leftField: langService.getTranslationByPath(
												'marketplace',
												'filter',
												'minWins'
											),
											rightField: langService.getTranslationByPath(
												'marketplace',
												'filter',
												'maxWins'
											),
										}}
									/>
								)}
							</DragonFilterWrapper>
						</div>
					)}

					{isBirthdayVisible && (
						<div
							className={cx({
								[style.dragonFilterDropdownWrapper]: true,
								[style.forceShow]: birthdayFilterFilled,
							})}
						>
							<DragonFilterWrapper
								label={birthdayFilterLabel}
								onFilterSave={() => applyFilter(EParamFilterType.birthday)}
								onFilterReset={() => reset(EParamFilterType.birthday)}
								isOpened={openedFilter === EDragonFilterType.BIRTHDAY}
								onChangeOpenState={() =>
									toggleOpenedFilter(EDragonFilterType.BIRTHDAY)
								}
								isFilled={birthdayFilterFilled}
								dropSide="left"
							>
								<DateRange
									selectedDateStart={currentBirthFrom}
									selectedDateEnd={currentBirthTo}
									minDate={MIN_BIRTH_DAY_DATE}
									onSelect={changeBirthday}
								/>
							</DragonFilterWrapper>
						</div>
					)}
				</div>
				<div className={style.dragonFilterContainerControls}>
					<Button fullWidth={true} onClick={() => toggleOpenMobileFilters(true)}>
						<div className={style.viewFilterButtonWrapper}>
							<FilterIcon />{' '}
							{langService.getTranslationByPath('marketplace', 'viewFilters')}
						</div>
					</Button>
					<Button
						onClick={() => reset()}
						classNames={[
							cx({
								[style.resetControl]: true,
								[style.filled]: isFilterDirty,
							}),
						]}
						fullWidth={true}
						elevation={false}
					>
						{langService.getTranslationByPath('common', 'reset')}
					</Button>
				</div>
				<DragonFilterMobileModal
					disabledTypeList={disabledTypeList}
					listController={listController}
				/>
			</div>
		);
	}
);
