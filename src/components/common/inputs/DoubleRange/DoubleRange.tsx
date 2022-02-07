import React, { useEffect, useState } from 'react';

import style from 'components/common/inputs/DoubleRange/DoubleRange.module.scss';

interface DoubleRangeProps extends React.InputHTMLAttributes<HTMLElement> {
	range: {
		min: number;
		max: number;
		defaultMin?: number;
		defaultMax?: number;
	};
	rangeValue: {
		min: number;
		max: number;
	};
	onChangeCallback: (range1Value: number, range2Value: number) => void;
}

export const DoubleRange: React.FC<DoubleRangeProps> = ({
	range,
	onChangeCallback,
	rangeValue,
	...props
}) => {
	const [offset, setOffset] = useState<number>();
	const [width, setWidth] = useState<number>();

	const space = range.max - range.min;

	useEffect(() => {
		setOffset(((rangeValue.min - range.min) / space) * 100);
		setWidth(((rangeValue.max - rangeValue.min) / space) * 100);

		if (rangeValue.min > rangeValue.max) {
			onChangeCallback(rangeValue.max, rangeValue.min);
			return;
		}

		onChangeCallback(rangeValue.min, rangeValue.max);
	}, [rangeValue.min, rangeValue.max]);

	return (
		<div className={style.doubleRange}>
			<div className={style.doubleRange__inputs}>
				<input
					className={style.doubleRange__inputs__input}
					type="range"
					value={rangeValue.min}
					min={range.min}
					max={range.max}
					onInput={(e: React.ChangeEvent<HTMLInputElement>) =>
						onChangeCallback(+e.target.value, rangeValue.max)
					}
					{...props}
				/>
				<input
					className={style.doubleRange__inputs__input}
					type="range"
					value={rangeValue.max}
					min={range.min}
					max={range.max}
					onInput={(e: React.ChangeEvent<HTMLInputElement>) =>
						onChangeCallback(rangeValue.min, +e.target.value)
					}
					{...props}
				/>
			</div>
			<div className={style.doubleRange__lineWrapper}>
				<div
					style={{
						left: `${offset}%`,
						width: `${width}%`,
					}}
					className={style.doubleRange__line}
				/>
			</div>
		</div>
	);
};
