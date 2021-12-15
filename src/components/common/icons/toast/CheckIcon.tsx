import React from 'react';
import Icon from 'static/icons/Toast/CheckIcon.svg';

export const CheckIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img src={Icon} alt="" className={className} />;
};
