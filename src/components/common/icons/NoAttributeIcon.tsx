import React from 'react';
import Icon from 'static/icons/Novatar/NoAttributeIcon.svg';

export const NoAttributeIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
