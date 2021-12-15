import React from 'react';

import Icon from 'static/icons/Header/SettingsIcon.svg';

export const SettingsIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="settings" className={className} src={Icon} />;
};
