import React from 'react';
import cx from 'classnames';

import style from 'components/common/inputs/SellInput/SellInput.module.scss';
import { Counter } from 'components/common/inputs/Counter/Counter';
import { HoverTip } from 'components/common/HoverTip/HoverTip';

interface ISellInputProps {
	className?: string;
	label: string;
	value: string;
	setValue: (val: string) => void;
	icon?: React.ReactNode;
	step: number;
	min?: number;
	additionalText?: string;
	tooltip?: {
		title: string;
		text: string;
	};
	error?: boolean;
	errorLabel?: string;
}

export const SellInput: React.FC<ISellInputProps> = (props) => {
	const {
		label,
		value,
		setValue,
		className,
		icon,
		step,
		min,
		additionalText,
		tooltip,
		error,
		errorLabel,
	} = props;

	return (
		<div className={cx(style.sellInputWrapper, className)}>
			<div className={style.sellInputWrapper__textWrapper}>
				<span className={cx('body-medium-font', style.sellInputWrapper__label)}>
					{label}
				</span>
				{tooltip && <HoverTip title={tooltip.title} text={tooltip.text} />}
			</div>
			<div className={style.sellInputWrapper__counterWrapper}>
				<Counter
					step={step}
					value={value}
					setValue={setValue}
					icon={icon}
					min={min}
					error={error}
					errorLabel={errorLabel}
				/>
				{additionalText && (
					<span
						className={cx(
							'body-medium-font',
							style.sellInputWrapper__counterWrapper__additionalText
						)}
					>
						{additionalText}
					</span>
				)}
			</div>
		</div>
	);
};
