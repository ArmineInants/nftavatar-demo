import React from 'react';

import Icon from 'static/icons/ShareIcon.svg';

export const ShareIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
