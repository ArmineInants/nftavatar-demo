import React from 'react';

import { ReactComponent as Icon } from 'static/icons/MoneyIcon.svg';

type TMoneyIconProps = {
	className?: string;
	color?: string;
};

export const MoneyIcon: React.FC<TMoneyIconProps> = ({ className, color = '#97979B' }) => {
	return <Icon className={className} fill={color} />;
};
