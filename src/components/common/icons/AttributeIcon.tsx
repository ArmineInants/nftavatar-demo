import React from 'react';
import Icon from 'static/icons/AttributeIcon.svg';

export const AttributeIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
