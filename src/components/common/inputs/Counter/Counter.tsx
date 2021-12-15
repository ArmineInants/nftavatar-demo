import React from 'react';
import cx from 'classnames';
import style from 'components/common/inputs/Counter/Counter.module.scss';
import { AngleBottomIcon } from 'components/common/icons/counter/AngleBottomIcon';

interface CounterProps {
	icon?: React.ReactNode;
	value?: string;
	step: number;
	setValue?: (num: string) => void;
	min?: number;
	max?: number;
	disabled?: boolean;
	error?: boolean;
	errorLabel?: string;
}

export const Counter: React.FC<CounterProps> = ({
	icon,
	value = 0,
	step,
	setValue,
	min,
	max,
	disabled = false,
	error,
	errorLabel,
}) => {
	// Костыль из-за 0.1 + 0.2 === 0.300000000000004
	const countNumbersAfterComa = String(step).split('.')[1];
	const k = countNumbersAfterComa ? Math.pow(10, countNumbersAfterComa.length) : 1000;

	const incrementValue = () => {
		if (disabled) return;
		if (max !== undefined && value === max) return;
		setValue && setValue((Math.round((Number(value) + step) * k) / k).toString());
	};

	const decrementValue = () => {
		if (disabled) return;
		if (min !== undefined && value === min) return;
		setValue && setValue((Math.round((Number(value) - step) * k) / k).toString());
	};

	return (
		<div className={style.counterWrapper}>
			<div className={cx(style.counter, disabled && style['counter--disabled'])}>
				{icon && (
					<div className={style['counter__icon-wrapper']}>
						<div className={style.counter__icon}>{icon}</div>
					</div>
				)}
				<input
					className={cx(style.counter__value, 'body-semi-large-font')}
					value={value}
					onChange={(e) => setValue && setValue(e.target.value)}
					type="number"
				/>
				<div className={style.counter__arrows}>
					<div onClick={incrementValue} className={style['counter__arrows__arrow-up']}>
						<AngleBottomIcon className={style['counter__arrows__arrow-up__icon']} />
					</div>
					<div onClick={decrementValue} className={style['counter__arrows__arrow-down']}>
						<AngleBottomIcon className={style['counter__arrows__arrow-down__icon']} />
					</div>
				</div>
			</div>
			{error && <div className={cx('body-micro-font', style.errorWrapper)}>{errorLabel}</div>}
		</div>
	);
};
