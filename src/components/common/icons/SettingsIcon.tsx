import React from 'react';

import Icon from 'static/icons/SettingsIcon.svg';

export const SettingsIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
