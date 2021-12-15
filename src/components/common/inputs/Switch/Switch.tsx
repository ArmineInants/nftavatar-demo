import React from 'react';

import './Switch.scss';

export const Switch: React.FC<React.InputHTMLAttributes<HTMLElement>> = ({ ...props }) => {
	return (
		<label className="switch">
			<input className="switch__input" type="checkbox" {...props} />
			<div className="switch__fake" />
		</label>
	);
};
