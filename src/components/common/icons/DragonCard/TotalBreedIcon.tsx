import React from 'react';
import Icon from 'static/icons/DragonCard/TotalBreedIcon.svg';

export const TotalBreedIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
