import React from 'react';

import Icon from 'static/icons/Header/LogoutIcon.svg';

export const LogoutIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="logout" className={className} src={Icon} />;
};
