import React from 'react';
import Icon from 'static/icons/ArrowRightGrey.svg';

export const ArrowRightGrey: React.FC<{ className?: string }> = ({ className }) => {
	return <img src={Icon} alt="" className={className} />;
};
