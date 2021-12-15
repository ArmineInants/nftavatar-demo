import React from 'react';
import Icon from 'static/icons/Toast/CrossIcon.svg';

export const CrossIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img src={Icon} alt="" className={className} />;
};
