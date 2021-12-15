import React from 'react';
import Icon from 'static/icons/BreedDragons/HeartIcon.svg';

export const BreedDragonHeartIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
