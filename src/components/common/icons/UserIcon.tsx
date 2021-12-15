import React from 'react';

import Icon from 'static/icons/UserIcon.svg';

export const UserIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
