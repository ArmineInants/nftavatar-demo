import React from 'react';
import {
	DragonCheckBoxFilter,
	IDragonCheckBoxFilterProps,
} from 'components/lists/dragons/DragonListHeader/DragonFilter/DragonCheckBoxFilter/DragonCheckBoxFilter';
//import cx from 'classnames';
import style from 'components/lists/dragons/DragonListHeader/DragonFilter/DragonTypeAndAttributesFilter/DragonTypeAndAttributesFilter.module.scss';
//import { Accordion } from 'components/lists/dragons/DragonListHeader/DragonFilter/DragonTypeAndAttributesFilter/Accordion/Accordion';
import { langService } from 'services/LangService';
import {
	EAttributeType,
	EDragonType,
	IDragonAttributes,
	ILastWrongFocusedGeneLevel,
} from 'interfaces/Dragon';
//import { dragonXAttributes, dragonYAttributes, dragonZAttributes } from 'constants/dragon';
//import { attributeNames } from 'constants/DragonAttributeNames';
import { accordionsStateDefault } from 'constants/dragonList';

interface DragonTypeAndAttributesFilterProps extends IDragonCheckBoxFilterProps {
	lastWrongFocusedGeneLevel: ILastWrongFocusedGeneLevel | null;
	accordionsState: typeof accordionsStateDefault;
	disabledTypes?: EDragonType[];
	setAccordionState: (attribute: keyof IDragonAttributes, value: boolean) => void;
	isPossiblyChoosingLevels: (type: EAttributeType) => boolean;
	changeAttributes: (attribute: keyof IDragonAttributes, level: number) => void;
	getSelectedAttributes: (attribute: keyof IDragonAttributes) => number[];
}

export const DragonTypeAndAttributesFilter: React.FC<DragonTypeAndAttributesFilterProps> = ({
	items,
	selected,
	onSelect,
	isPossiblyChoosingLevels,
	changeAttributes,
	getSelectedAttributes,
	lastWrongFocusedGeneLevel,
	disabledTypes,
	accordionsState,
	setAccordionState,
}) => {
	return (
		<div className={style.wrapper}>
			<h6 className="headline-semi-micro-font">
				{langService.getTranslationByPath('marketplace', 'sort', 'type')}
			</h6>
			<div className={style.typeCheckboxs}>
				<DragonCheckBoxFilter
					items={items}
					selected={selected}
					onSelect={onSelect}
					disabledItems={disabledTypes}
				/>
			</div>
			{/*			<h6 className={'headline-semi-micro-font'}>
				{langService.getTranslationByPath('dragon', 'attributes')}
			</h6>

			<div className={style.gen}>
				<span className="moon-font-color body-micro-font">
					{langService.getTranslationByPath('marketplace', 'attributes', 'gen')}
				</span>
				<div className={cx(style.selectedGen, style.selectedGenCommon)}>
					{EDragonType.Common}
				</div>
			</div>
			{dragonXAttributes.map((attribute, index) => {
				return (
					<Accordion
						key={index}
						title={attributeNames[attribute]}
						geneType={EDragonType.Common}
						isDisabledSelecting={!isPossiblyChoosingLevels(EAttributeType.Common)}
						changeAttributes={changeAttributes}
						selectedAttributes={getSelectedAttributes(attribute)}
						attribute={attribute}
						lastWrongFocusedGeneLevel={lastWrongFocusedGeneLevel}
						accordionsState={accordionsState}
						setAccordionState={setAccordionState}
					/>
				);
			})}

			<div className={style.gen}>
				<span className="moon-font-color body-micro-font">
					{langService.getTranslationByPath('marketplace', 'attributes', 'gen')}
				</span>
				<div className={cx(style.selectedGen, style.selectedGenRare)}>
					{EDragonType.Rare}
				</div>
			</div>
			{dragonYAttributes.map((attribute, index) => {
				return (
					<Accordion
						key={index}
						title={attributeNames[attribute]}
						geneType={EDragonType.Rare}
						isDisabledSelecting={!isPossiblyChoosingLevels(EAttributeType.Rare)}
						changeAttributes={changeAttributes}
						selectedAttributes={getSelectedAttributes(attribute)}
						attribute={attribute}
						lastWrongFocusedGeneLevel={lastWrongFocusedGeneLevel}
						accordionsState={accordionsState}
						setAccordionState={setAccordionState}
					/>
				);
			})}

			<div className={style.gen}>
				<span className="moon-font-color body-micro-font">
					{langService.getTranslationByPath('marketplace', 'attributes', 'gen')}
				</span>
				<div className={cx(style.selectedGen, style.selectedGenEpic)}>
					{EDragonType.Epic}
				</div>
			</div>
			{dragonZAttributes.map((attribute, index) => {
				return (
					<Accordion
						key={index}
						title={attributeNames[attribute]}
						geneType={EDragonType.Epic}
						isDisabledSelecting={!isPossiblyChoosingLevels(EAttributeType.Epic)}
						changeAttributes={changeAttributes}
						selectedAttributes={getSelectedAttributes(attribute)}
						attribute={attribute}
						lastWrongFocusedGeneLevel={lastWrongFocusedGeneLevel}
						accordionsState={accordionsState}
						setAccordionState={setAccordionState}
					/>
				);
			})}*/}
		</div>
	);
};
