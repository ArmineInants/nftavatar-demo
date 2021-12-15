import { INTERVALS, INCOMES } from 'constants/calculator';

export const sliderTransform = (
	value: number
): {
	count: number;
	income: number;
} => {
	const step = 100 / (INTERVALS.length - 1);

	const startIndex = Math.floor(value / step);

	const remainder = (value / step) % 1;

	const count = Math.round(caluclateFromArray(INTERVALS, startIndex, remainder));

	const income = caluclateFromArray(INCOMES, startIndex, remainder);

	return {
		count,
		income,
	};
};

const caluclateFromArray = (array: number[], startIndex: number, remainder: number): number => {
	return startIndex === array.length - 1
		? array[array.length - 1]
		: (array[startIndex + 1] - array[startIndex]) * remainder + array[startIndex];
};
