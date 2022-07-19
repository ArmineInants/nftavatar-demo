export const zeroPad = (value: Uint8Array, length: number): Uint8Array => {
	if (value.length > length) {
		throw new Error('Value out of range');
	}

	const result = new Uint8Array(length);

	result.set(value, length - value.length);

	return result;
};

export const arrayify = (value: number): Uint8Array => {
	const result: any = [];

	while (value) {
		result.unshift(value & 0xff);
		value = parseInt(String(value / 256));
	}

	if (result.length === 0) {
		result.push(0);
	}

	return new Uint8Array(result);
};

export const hexConcat = (arrayOfHex: string[]): string => {
	let result = '0x';

	arrayOfHex.forEach((hex) => {
		result += hex.substring(2);
	});

	return result;
};

export const convertWeiToEth = (wei: string): string => {
	return (parseInt(wei) / Math.pow(10, 18)).toString();
};
