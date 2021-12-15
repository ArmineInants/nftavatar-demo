import React from 'react';

import './RadioButton.scss';

export const RadioButton: React.FC<React.InputHTMLAttributes<HTMLElement>> = ({
	children,
	...props
}) => {
	return (
		<label className="radio-button">
			<input className="radio-button__input" type="radio" {...props} />
			<span className="radio-button__text">{children}</span>
		</label>
	);
};
