import React from 'react';
import Icon from 'static/icons/DragonCard/TotalEarnedIcon.svg';

export const TotalEarnedIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
