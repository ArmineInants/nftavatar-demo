import React from 'react';
import Icon from 'static/icons/Dragon/NoAttributeIcon.svg';

export const NoAttributeIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
