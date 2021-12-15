// проверяет вхождение массива 'b' в массив 'a' (только для массивов с уникальными значениями)
export const hasAll = (a: any[], b: any[]): boolean => {
	const setB = new Set(b);
	const result = [];

	for (let i = 0; i < a.length; i++) {
		if (setB.has(a[i])) result.push(a[i]);
	}

	return result.length === b.length;
};
