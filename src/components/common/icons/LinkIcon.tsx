import React from 'react';

import Icon from 'static/icons/LinkIcon.svg';

export const LinkIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
