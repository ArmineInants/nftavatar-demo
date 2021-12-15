import React from 'react';

import Icon from 'static/icons/BurgerIcon.svg';

export const BurgerIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
