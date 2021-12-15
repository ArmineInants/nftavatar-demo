import React from 'react';

import Icon from 'static/icons/GreenCheckIcon.svg';

export const GreenCheckIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
