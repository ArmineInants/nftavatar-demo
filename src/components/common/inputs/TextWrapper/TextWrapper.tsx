import React from 'react';
import cx from 'classnames';
import { Tooltip, TooltipProps } from 'components/common/Tooltip/Tooltip';
import { EWrapperStatus } from 'enum/wrapperStatus';
import style from 'components/common/inputs/TextWrapper/TextWrapper.module.scss';

export interface TextWrapperProps extends TooltipProps {
	status?: EWrapperStatus;
	helpText?: string;
	tooltip?: TooltipProps | undefined;
	inputLabel?: {
		name: string;
		isRequired?: boolean;
	};
	wrapperTheme?: 'light' | 'dark';
}

export const TextWrapper: React.FC<TextWrapperProps> = ({
	children,
	status,
	helpText,
	tooltip,
	inputLabel,
	wrapperTheme = 'light',
}) => {
	return (
		<div className={cx(style['text-wrapper'], status && style[`text-wrapper--${status}`])}>
			{inputLabel && (
				<div className={cx(style['label-wrapper'], 'body-small-font')}>
					<label
						className={cx(
							wrapperTheme === 'light' ? 'primary-font-color' : 'sky-font-color',
							'body-small-font'
						)}
					>
						{inputLabel.name}
					</label>
					{inputLabel.isRequired && (
						<span className={style['label-wrapper__star']}>*</span>
					)}
				</div>
			)}
			{tooltip && (
				<div className={style['text-wrapper__tooltip-wrapper']}>
					<Tooltip
						tooltipType={tooltip.tooltipType}
						label={tooltip.label}
						text={tooltip.text}
						anglePosition={tooltip.anglePosition}
					>
						{tooltip.text}
					</Tooltip>
				</div>
			)}
			{children}
			{helpText && (
				<span className={cx(style['text-wrapper__help-text'], 'body-micro-font')}>
					{helpText}
				</span>
			)}
		</div>
	);
};
