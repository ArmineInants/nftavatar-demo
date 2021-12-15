export const valueToPrecision = (value: string | number, precision = 3): string => {
	let parsedValue = value;
	if (typeof parsedValue === 'string') {
		parsedValue = parseFloat(parsedValue);
	}
	if (parsedValue % 1 === 0) return parsedValue + '';
	return parsedValue.toFixed(precision);
};
