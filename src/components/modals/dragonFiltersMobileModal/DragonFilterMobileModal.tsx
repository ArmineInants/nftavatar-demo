import React from 'react';
import { observer } from 'mobx-react-lite';
//import cx from 'classnames';

import { DragonListController } from 'controllers/dragon/DragonListController';

import { Modal } from 'components/common/modal/Modal';
import { Button } from 'components/common/buttons/Button/Button';
//import { Loader } from 'components/common/Loader/Loader';
//import { DateRange } from 'components/common/inputs/DateRange/DateRange';

import { DragonTypeAndAttributesFilter } from 'components/lists/dragons/DragonListHeader/DragonFilter/DragonTypeAndAttributesFilter/DragonTypeAndAttributesFilter';
//import { DragonRangeFilter } from 'components/lists/dragons/DragonListHeader/DragonFilter/DragonRangeFilter/DragonRangeFilter';

import style from 'components/modals/dragonFiltersMobileModal/DragonFilterMobileModal.module.scss';
//import textWrapperStyle from 'components/common/inputs/TextWrapper/TextWrapper.module.scss';
import { WindowHandler } from 'components/utils/WindowHandler/WindowHandler';

import { dragonTypeCheckboxItems } from 'constants/dragonList';

import { langService } from 'services/LangService';

import { EWindowEvent } from 'enum/windowEvents';

import { isMobileOrTablet } from 'utils/responsive';
import { EDragonType } from 'interfaces/Dragon';

//const MIN_BIRTH_DAY_DATE = new Date(2021, 6, 1);

interface IDragonMobileModalProps {
	listController: DragonListController;
	disabledTypeList?: EDragonType[];
}

export const DragonFilterMobileModal: React.FC<IDragonMobileModalProps> = observer(
	({ listController, disabledTypeList }) => {
		const {
			applyFilter,
			reset,
			changeFilter,
			//changeBirthday,
			draftParams,
			//params,
			isMobileFiltersOpened,
			toggleOpenMobileFilters,
			isPossiblyChoosingLevels,
			changeAttributes,
			getSelectedAttributes,
			//changePrice,
			//changeWins,
			//priceRange,
			//winsRange,
			lastWrongFocusedGeneLevel,
			resetLastWrongFocusedGeneLevel,
			accordionsState,
			setAccordionState,
		} = listController;
		const draftCurrentTypes = draftParams.typeFilter || [];
		// const draftCurrentStatus = draftParams.status || [];
		// const draftCurrentPrice = draftParams.price || null;
		// const draftCurrentBattles = draftParams.battlesWon || null;
		//const draftCurrentWinsFrom = draftParams.winsFrom;
		//const draftCurrentWinsTo = draftParams.winsTo;
		//const draftCurrentPriceFrom = draftParams.priceFrom;
		//const draftCurrentPriceTo = draftParams.priceTo;

		//const currentWinsFrom = params.winsFrom;
		//const currentWinsTo = params.winsTo;
		//const currentBirthFrom = params.birthFrom;
		//const currentBirthTo = params.birthTo;
		//const currentPriceFrom = params.priceFrom;
		//const currentPriceTo = params.priceTo;

		return (
			<>
				<WindowHandler
					event={EWindowEvent.orientationchange}
					callback={() => toggleOpenMobileFilters(false)}
				/>
				{!isMobileOrTablet() && (
					<WindowHandler
						event={EWindowEvent.resize}
						callback={() => toggleOpenMobileFilters(false)}
					/>
				)}
				<Modal
					isOpened={isMobileFiltersOpened}
					onCancel={() => toggleOpenMobileFilters(false)}
					header={{
						type: 'text',
						content: langService.getTranslationByPath(
							'marketplace',
							'filters',
							'allFilters'
						),
					}}
				>
					<div className={style.dragonFilterMobileWrapper}>
						<div
							onScroll={resetLastWrongFocusedGeneLevel}
							className={style.scrollableWrapper}
						>
							<div className={style.filterSectionWrapper}>
								{isMobileFiltersOpened && (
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
							</div>
							{/*							<div className={style.filterSectionWrapper}>
								<span
									className={cx(
										'body-semi-large-font',
										style.filterSectionHeader
									)}
								>
									{langService.getTranslationByPath(
										'marketplace',
										'sort',
										'price'
									)}
								</span>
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
							</div>*/}
							{/*<div className={style.filterSectionWrapper}>
								<span
									className={cx(
										'body-semi-large-font',
										style.filterSectionHeader
									)}
								>
									{langService.getTranslationByPath(
										'marketplace',
										'filter',
										'battles'
									)}
								</span>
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
											min: currentWinsFrom || winsRange.min,
											max: currentWinsTo || winsRange.max,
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
							</div>*/}
							{/*<div className={style.filterSectionWrapper}>
								<span
									className={cx(
										'body-semi-large-font',
										style.filterSectionHeader
									)}
								>
									{langService.getTranslationByPath(
										'marketplace',
										'filter',
										'birthday'
									)}
								</span>
								 TODO вынести лейбл как отдельный компонент
								<div
									className={cx(
										textWrapperStyle['label-wrapper'],
										'body-small-font'
									)}
								>
									<label
										className={cx(
											textWrapperStyle['label-wrapper__label'],
											'body-small-font'
										)}
									>
										{langService.getTranslationByPath(
											'marketplace',
											'filter',
											'dragonBirth'
										)}
									</label>
								</div>
								<DateRange
									onSelect={changeBirthday}
									selectedDateStart={currentBirthFrom}
									selectedDateEnd={currentBirthTo}
									minDate={MIN_BIRTH_DAY_DATE}
								/>
							</div>*/}
						</div>
						<div className={style.filterControls}>
							<div className={style.filterControlsInner}>
								<Button fullWidth={true} elevation={false} onClick={() => reset()}>
									{langService.getTranslationByPath('common', 'reset')}
								</Button>
								<Button
									fullWidth={true}
									buttonType={'void'}
									onClick={() => applyFilter()}
								>
									{langService.getTranslationByPath('common', 'search')}
								</Button>
							</div>
						</div>
					</div>
				</Modal>
			</>
		);
	}
);
