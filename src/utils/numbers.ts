export const abbreviateNumber = (value: number, precision = 2, pFloat = false): string => {
	let newValue = value;
	const suffixes = ['', 'k', 'm', 'b', 't'];
	let suffixNum = 0;
	if (newValue < 1000) {
		return newValue.toString();
	}
	while (newValue >= 1000) {
		newValue /= 1000;
		suffixNum++;
	}
	let output: string = pFloat
		? parseFloat(newValue.toFixed(precision)).toString()
		: newValue.toFixed(precision);
	output += suffixes[suffixNum];
	return output;
};

export const numberWithSpaces = (value: number): string => {
	const parts = value.toString().split('.');
	parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
	return parts.join('.');
};

export const formatNumbersSuffix = (value: number): string => {
	const s = String(value);
	const len = s.length;
	const end = s.substr(len - 1, 1);
	const teen = len > 1 && s.substr(len - 2, 1) === '1';
	let ord = 'th';
	if (end === '1' && !teen) {
		ord = 'st';
	} else if (end === '2' && !teen) {
		ord = 'nd';
	} else if (end === '3' && !teen) {
		ord = 'rd';
	}
	return `${value}${ord}`;
};
