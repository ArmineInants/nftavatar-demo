import React from 'react';
import Icon from 'static/icons/DragonCard/TotalWinsArenaIcon.svg';

export const TotalWinsArenaIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
