import React from 'react';
import { formatText, textSeparatorRegex } from 'utils/formatText';

const formatReactNode = (text: string, ...replace: React.ReactNode[]): React.ReactNode => {
	let onlyStrings = true;
	for (const item of replace) {
		if (typeof item !== 'string') {
			onlyStrings = false;
			break;
		}
	}
	if (onlyStrings) {
		return formatText(text, ...(replace as string[]))
	}
	const matches: string[] = text.split(textSeparatorRegex)
	const output: React.ReactNode[] = []
	for (let i = 0; i < matches.length; i++) {
		if (i % 2) {
			output.push(replace[+matches[i]]);
		} else {
			output.push(matches[i]);
		}
	}
	return React.createElement(React.Fragment, null, ...output)
}

export { formatReactNode }
