import React from 'react';

import Icon from 'static/icons/SellIcon.svg';

export const SellIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
