import React from 'react';
import style from 'components/lists/dragons/DragonListHeader/DragonFilter/DragonFilter.module.scss';
import { observer } from 'mobx-react-lite';
import cx from 'classnames';
import { Button } from 'components/common/buttons/Button/Button';
import { FilterIcon } from 'components/common/icons/FilterIcon';
import { Loader } from 'components/common/Loader/Loader';
import { DragonFilterWrapper } from 'components/lists/dragons/DragonListHeader/DragonFilter/DragonFilterWrapper';
import { DragonRangeFilter } from 'components/lists/dragons/DragonListHeader/DragonFilter/DragonRangeFilter/DragonRangeFilter';
import { DragonFilterMobileModal } from 'components/modals/dragonFiltersMobileModal/DragonFilterMobileModal';
import { DragonListController } from 'controllers/dragon/DragonListController';
import { EDragonFilterType } from 'enum/dragonList';
import { langService } from 'services/LangService';
import { EParamFilterType } from 'interfaces/Dragon';
import { eggTypeCheckboxItems } from '../../../../../constants/eggList';
import { map } from 'lodash';
// import { DragonCheckBoxFilter } from '../../DragonListHeader/DragonFilter/DragonCheckBoxFilter/DragonCheckBoxFilter';
// import { eggTypeCheckboxItems } from 'constants/eggList';

interface IDragonContainerProps {
	isTypeVisible?: boolean;
	isPriceVisible?: boolean;
	listController: DragonListController;
}

export const EggFilterContainer: React.FC<IDragonContainerProps> = observer(
	({ listController }) => {
		const {
			applyFilter,
			reset,
			// changeFilter,
			changePrice,
			draftParams,
			params,
			openedFilter,
			toggleOpenedFilter,
			toggleOpenMobileFilters,
			getCountOfSelectedAttributes,
			priceRange,
			// TODO: uncomment later
			// resetLastWrongFocusedGeneLevel,
		} = listController;
		// TODO: uncomment later
		//const draftCurrentTypes = draftParams.typeFilter || [];
		const draftCurrentPriceFrom = draftParams.priceFrom;
		const draftCurrentPriceTo = draftParams.priceTo;

		const currentTypes = params.typeFilter || [];
		const currentPriceFrom = params.priceFrom;
		const currentPriceTo = params.priceTo;
		// TODO: remove later
		const isPriceVisible = false;
		const countOfSelectedAttributes = getCountOfSelectedAttributes('all', 'clean');
		// TODO: uncomment later
		/*const typeFilterLabel =
			currentTypes.length > 0 || countOfSelectedAttributes > 0
				? langService.getTranslationText(
				(path) => path('marketplace', 'filter', 'typeSelected'),
				(t) => t('' + currentTypes.length),
				)
				: langService.getTranslationByPath('marketplace', 'filter', 'type');*/
		const typeAndAttributesFilterFilled =
			currentTypes.length > 0 || countOfSelectedAttributes > 0;

		const priceFilterLabel =
			priceRange !== null && (!!currentPriceFrom || !!currentPriceTo)
				? langService.getTranslationText(
						(path) => path('marketplace', 'filter', 'priceSelected'),
						(t) => t('' + (currentPriceFrom || 0), '' + currentPriceTo)
				  )
				: langService.getTranslationByPath('marketplace', 'sort', 'price');
		const priceFilterFilled = priceRange !== null && (!!currentPriceFrom || !!currentPriceTo);

		const isFilterDirty = typeAndAttributesFilterFilled || priceFilterFilled;

		return (
			<div className={style.dragonFilterContainer}>
				<div
					className={cx({
						[style.dragonFilterZone]: true,
						[style.filterDirty]: isFilterDirty,
					})}
				>
					{/* TODO: // uncomment later
					<div
						className={cx({
							[style.dragonFilterDropdownWrapper]: true,
							[style.forceShow]: typeAndAttributesFilterFilled,
						})}
					>
						{						<DragonFilterWrapper
							label={typeFilterLabel}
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
							<div className={style.typeCheckboxs}>
								<DragonCheckBoxFilter
									items={eggTypeCheckboxItems}
									selected={draftCurrentTypes}
									onSelect={changeFilter}
								/>
							</div>
						</DragonFilterWrapper>
					</div>*/}
					<div className={style.eggsTypesWrapper}>
						{map(eggTypeCheckboxItems, ({ label }) => (
							<Button key={label} onClick={() => null} buttonType={'dark'}>
								{label}
							</Button>
						))}
					</div>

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
				</div>
				<div className={style.dragonFilterContainerControls}>
					<Button
						fullWidth={true}
						onClick={() => toggleOpenMobileFilters(true)}
						buttonType={'dark'}
					>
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
						buttonType={'dark'}
					>
						{langService.getTranslationByPath('common', 'reset')}
					</Button>
				</div>
				<DragonFilterMobileModal listController={listController} />
			</div>
		);
	}
);
