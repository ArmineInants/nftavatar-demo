import React from 'react';

import { ReactComponent as Icon } from 'static/icons/DragonFaceIcon.svg';

type TDragonFaceIconProps = {
	className?: string;
	color?: string;
};

export const DragonFaceIcon: React.FC<TDragonFaceIconProps> = ({
	className,
	color = '#97979B',
}) => {
	return <Icon className={className} fill={color} />;
};
