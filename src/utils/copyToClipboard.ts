export const copyToClipboard = async (value: string): Promise<void> => {
	try {
		await navigator.clipboard.writeText(value);
	} catch (error) {
		const tempField = document.createElement('input');
		tempField.style.position = 'absolute';
		tempField.style.left = '-99999px';
		tempField.value = value;
		document.body.appendChild(tempField);
		tempField.select();
		document.execCommand('copy');
		document.body.removeChild(tempField);
	}
};
