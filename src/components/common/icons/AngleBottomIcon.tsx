import React from 'react';

import Icon from 'static/icons/AngleBottomIcon.svg';

export const AngleBottomIcon: React.FC<{
	className?: string;
	isRotateBy180?: boolean;
}> = ({ className, isRotateBy180 = false }) => {
	return (
		<img
			alt=""
			style={isRotateBy180 ? { transform: 'rotate(180deg)' } : {}}
			className={className}
			src={Icon}
		/>
	);
};
