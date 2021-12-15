import React from 'react';
import cx from 'classnames';
import { ETooltipType } from 'enum/tooltipType';
import style from 'components/common/Tooltip/Tooltip.module.scss';

export interface TooltipProps {
	tooltipType?: ETooltipType;
	label?: string;
	text?: string;
	anglePosition?: {
		// side: 'left' | 'top' | 'right' | 'bottom';
		side: string;
	};
	hideArrowOnMobile?: boolean;
}

export const Tooltip: React.FC<TooltipProps> = ({
	label,
	text,
	tooltipType = ETooltipType.Common,
	anglePosition = { side: 'bottom' },
	hideArrowOnMobile,
}) => {
	return (
		<div
			className={cx(
				style.tooltip,
				style[`tooltip--${tooltipType}`],
				style[`tooltip__side--${anglePosition.side}`],
				style[`tooltip--hideArrowOnMobile`]
			)}
		>
			<label className={cx(style.tooltip__label, 'body-medium-font')}>{label}</label>
			<span className={cx(style.tooltip__text, 'moon-font-color', 'body-small-font')}>
				{text}
			</span>
		</div>
	);
};
