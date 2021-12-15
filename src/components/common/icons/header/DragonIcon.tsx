import React from 'react';

import Icon from 'static/icons/Header/DragonIcon.svg';

export const DragonIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="dragon" className={className} src={Icon} />;
};
