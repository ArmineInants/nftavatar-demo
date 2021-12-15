import React, { useRef, useState, useEffect } from 'react';
import style from 'components/lists/dragons/DragonListHeader/DragonFilter/DragonTypeAndAttributesFilter/Accordion/GeneLevel/GeneLevel.module.scss';
import cx from 'classnames';
import { langService } from 'services/LangService';
import { EDragonType, IDragonAttributes, ILastWrongFocusedGeneLevel } from 'interfaces/Dragon';
import { TooltipWrapper } from 'components/common/TooltipWrapper/TooltipWrapper';

interface GeneLevelProps {
	level: number;
	isDisabled?: boolean;
	geneType: EDragonType.Common | EDragonType.Rare | EDragonType.Epic | EDragonType.Legendary;
	attribute: keyof IDragonAttributes;
	isChecked: boolean;
	lastWrongFocusedGeneLevel: ILastWrongFocusedGeneLevel | null;
	onSelect: (attribute: keyof IDragonAttributes, level: number, isDisabled?: boolean) => void;
}

export const GeneLevel: React.FC<GeneLevelProps> = ({
	level,
	isDisabled,
	geneType,
	onSelect,
	isChecked,
	attribute,
	lastWrongFocusedGeneLevel,
}) => {
	const [isShowedTooltip, setIsShowedTooltip] = useState<boolean>(false);
	const timeoutRef = useRef<any>();

	const checkboxChanged = () => {
		onSelect(attribute, level, isDisabled);
	};

	const drawTooltip = () => {
		if (isShowedTooltip) return;

		setIsShowedTooltip(true);

		timeoutRef.current = setTimeout(() => {
			setIsShowedTooltip(false);
		}, 3000);
	};

	useEffect(() => {
		if (lastWrongFocusedGeneLevel === null && isShowedTooltip) {
			setIsShowedTooltip(false);
			clearTimeout(timeoutRef.current);
		} else if (
			lastWrongFocusedGeneLevel !== null &&
			lastWrongFocusedGeneLevel.attribute === attribute &&
			lastWrongFocusedGeneLevel.level === level
		) {
			drawTooltip();
		}
	}, [lastWrongFocusedGeneLevel]);

	useEffect(() => {
		return () => {
			if (isShowedTooltip) {
				setIsShowedTooltip(false);
				clearTimeout(timeoutRef.current);
			}
		};
	});

	return (
		<TooltipWrapper
			isOpened={isShowedTooltip}
			label={langService.getTranslationByPath('marketplace', 'attributes', 'notAvailable')}
			text={
				isDisabled
					? langService.getTranslationText(
							(path) => path('marketplace', 'attributes', 'selectGeneType'),
							(t) => t(geneType)
					  )
					: lastWrongFocusedGeneLevel
					? lastWrongFocusedGeneLevel.message
					: ''
			}
		>
			<label>
				<input
					type="checkbox"
					className={style.checkbox}
					checked={isChecked}
					onChange={checkboxChanged}
				/>
				<div className={cx(style.geneLevel, 'moon-font-color', 'body-small-font')}>
					{geneType}-{level}
				</div>
			</label>
		</TooltipWrapper>
	);
};
