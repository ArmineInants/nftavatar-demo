import React from 'react';

import Icon from 'static/icons/CrackedEggIcon.svg';

export const CrackedEggIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
