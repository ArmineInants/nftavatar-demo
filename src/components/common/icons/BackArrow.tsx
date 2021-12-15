import React from 'react';
import Icon from 'static/icons/BackArrow.svg';

export const BackArrow: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
