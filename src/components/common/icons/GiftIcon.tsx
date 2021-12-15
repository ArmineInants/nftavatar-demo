import React from 'react';

import Icon from 'static/icons/GitfIcon.svg';

export const GiftIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
