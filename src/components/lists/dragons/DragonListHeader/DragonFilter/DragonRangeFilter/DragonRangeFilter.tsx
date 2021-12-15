import React from 'react';

import style from 'components/lists/dragons/DragonListHeader/DragonFilter/DragonRangeFilter/DragonRangeFilter.module.scss';
import { TextField } from 'components/common/inputs/TextField/TextField';
import { DoubleRange } from 'components/common/inputs/DoubleRange/DoubleRange';
import { observer } from 'mobx-react-lite';

interface DragonRangeFilterProps {
	min: number;
	max: number;
	currentRange: {
		min: number;
		max: number;
	};
	defaultRange: {
		min: number;
		max: number;
	};
	step: {
		forTextField: number;
		forRange: number;
	};
	onChangedRange: (currentMin: number, currentMax: number) => void;
	labels: {
		leftField: string;
		rightField: string;
	};
}

export const DragonRangeFilter: React.FC<DragonRangeFilterProps> = observer(
	({ min, max, currentRange, onChangedRange, step, labels, defaultRange }) => {
		return (
			<div className={style.dragonRangeFilter}>
				<div className={style.dragonRangeFilter__fields}>
					<TextField
						type="number"
						min={min}
						max={max}
						step={step.forTextField}
						inputLabel={{
							name: labels.leftField,
						}}
						classNames={[style.dragonRangeFilter__fields__field]}
						value={currentRange.min}
						onChange={(e) => {
							onChangedRange(Number(e.target.value), currentRange.max);
						}}
					/>
					<div className={style.line} />
					<TextField
						type="number"
						min={min}
						max={max}
						step={step.forTextField}
						inputLabel={{
							name: labels.rightField,
						}}
						classNames={[style.dragonRangeFilter__fields__field]}
						value={currentRange.max}
						onChange={(e) => {
							onChangedRange(currentRange.min, Number(e.target.value));
						}}
					/>
				</div>
				<div className={style.dragonRangeFilter__rangeWrapper}>
					<DoubleRange
						range={{
							min: min,
							max: max,
							defaultMin: defaultRange.min,
							defaultMax: defaultRange.max,
						}}
						rangeValue={{
							min: currentRange.min,
							max: currentRange.max,
						}}
						step={step.forRange}
						onChangeCallback={onChangedRange}
					/>
				</div>
			</div>
		);
	}
);
