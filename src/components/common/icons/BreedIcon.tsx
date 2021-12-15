import React from 'react';

import Icon from 'static/icons/BreedIcon.svg';

export const BreedIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
