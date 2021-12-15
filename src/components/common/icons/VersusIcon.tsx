import React from 'react';

import Icon from 'static/icons/VersusIcon.svg';

export const VersusIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
