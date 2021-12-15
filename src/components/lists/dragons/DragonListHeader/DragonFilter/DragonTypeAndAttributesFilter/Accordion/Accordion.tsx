import React from 'react';
import cx from 'classnames';
import style from 'components/lists/dragons/DragonListHeader/DragonFilter/DragonTypeAndAttributesFilter/Accordion/Accordion.module.scss';
import { AngleBottomIcon } from 'components/common/icons/AngleBottomIcon';
import { GeneLevel } from 'components/lists/dragons/DragonListHeader/DragonFilter/DragonTypeAndAttributesFilter/Accordion/GeneLevel/GeneLevel';
import { EDragonType, IDragonAttributes, ILastWrongFocusedGeneLevel } from 'interfaces/Dragon';
import { observer } from 'mobx-react-lite';
import { geneLevels } from 'constants/dragon';
import { accordionsStateDefault } from 'constants/dragonList';

interface AccordionProps {
	title: string;
	geneType: EDragonType.Common | EDragonType.Epic | EDragonType.Rare | EDragonType.Legendary;
	attribute: keyof IDragonAttributes;
	isDisabledSelecting: boolean;
	selectedAttributes: number[];
	lastWrongFocusedGeneLevel: ILastWrongFocusedGeneLevel | null;
	accordionsState: typeof accordionsStateDefault;
	setAccordionState: (attribute: keyof IDragonAttributes, value: boolean) => void;
	changeAttributes: (attribute: keyof IDragonAttributes, level: number) => void;
}

export const Accordion: React.FC<AccordionProps> = observer(
	({
		title,
		geneType,
		isDisabledSelecting,
		changeAttributes,
		attribute,
		selectedAttributes,
		lastWrongFocusedGeneLevel,
		accordionsState,
		setAccordionState,
	}) => {
		const isOpened = accordionsState[attribute];

		return (
			<div className={style.accordion}>
				<div
					onClick={() => setAccordionState(attribute, !isOpened)}
					className={style.header}
				>
					<div className={style.titleWrapper}>
						<h3 className="body-medium-font">{title}</h3>
						{selectedAttributes.length > 0 && (
							<div className={style.choicesNumber}>{selectedAttributes.length}</div>
						)}
					</div>
					<AngleBottomIcon isRotateBy180={!isOpened} />
				</div>
				{isOpened && (
					<div className={cx(style.body, isOpened && style['body--opened'])}>
						{geneLevels.map((_, index: number) => {
							return (
								<GeneLevel
									key={index}
									level={index}
									geneType={geneType}
									isDisabled={isDisabledSelecting}
									onSelect={changeAttributes}
									attribute={attribute}
									isChecked={selectedAttributes.includes(index)}
									lastWrongFocusedGeneLevel={lastWrongFocusedGeneLevel}
								/>
							);
						})}
					</div>
				)}
			</div>
		);
	}
);
