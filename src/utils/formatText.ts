const textSeparatorRegex = /{(\d+)}/g;

const formatText = (text: string, ...replace: string[]): string => {
	return text.replace(textSeparatorRegex, (_, id) =>
		replace[id] !== undefined && replace[id] !== null ? replace[id] : ''
	);
};

const stringToArray = (text: string): string[] =>
	text.split(new RegExp(/\r\n|\n|\r|\t|\s/, 'g')).filter(Boolean);

export { formatText, textSeparatorRegex, stringToArray };
