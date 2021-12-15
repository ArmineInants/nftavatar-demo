import React from 'react';

import Icon from 'static/icons/FilterIcon.svg';

export const FilterIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
