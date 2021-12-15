import React from 'react';

import Icon from 'static/icons/ThreeLinesIcon.svg';

export const ThreeLinesIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
