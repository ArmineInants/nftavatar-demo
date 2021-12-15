import React from 'react';

import Icon from 'static/icons/SortIcon.svg';

export const SortIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
