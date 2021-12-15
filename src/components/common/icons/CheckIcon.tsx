import React from 'react';

import Icon from 'static/icons/CheckIcon.svg';

export const CheckIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
