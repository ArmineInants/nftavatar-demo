import React, { useEffect, useState } from 'react';
import cx from 'clsx';

import style from 'components/common/inputs/Range/Range.module.scss';

interface RangeProps extends React.InputHTMLAttributes<HTMLElement> {
	range: {
		min: number;
		max: number;
	};
	rangeValue: number;
	onChangeCallback: (rangeValue: number) => void;
	isStopAnimation?: boolean;
}

export const Range: React.FC<RangeProps> = ({
	range,
	onChangeCallback,
	rangeValue,
	isStopAnimation,
	...props
}) => {
	const [width, setWidth] = useState<number>();

	const space = range.max - range.min;

	useEffect(() => {
		setWidth((rangeValue / space) * 100);

		onChangeCallback(rangeValue);
	}, [rangeValue]);

	return (
		<div className={style.range}>
			<div className={style.rangeWrapper}>
				<input
					className={style.input}
					type="range"
					value={rangeValue}
					min={range.min}
					max={range.max}
					onInput={(e: React.ChangeEvent<HTMLInputElement>) =>
						onChangeCallback(+e.target.value)
					}
					onKeyDown={(e) => {
						e.preventDefault();
					}}
					{...props}
				/>
			</div>
			<div className={style.rangeLineWrapper}>
				<div
					style={{
						width: `${width}%`,
					}}
					className={style.line}
				/>
			</div>
			<div className={style.rangeThumbWrapper}>
				<div
					style={{
						left: `${width}%`,
					}}
					className={cx(style.thumb, isStopAnimation && style.stop)}
				>
					<div className={style.circle} />
				</div>
			</div>
		</div>
	);
};
