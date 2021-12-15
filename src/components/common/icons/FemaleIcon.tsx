import React from 'react';

import Icon from 'static/icons/FemaleIcon.svg';

export const FemaleIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
