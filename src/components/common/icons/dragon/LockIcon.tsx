import React from 'react';

import Icon from 'static/icons/Dragon/LockIcon.svg';

export const LockIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img className={className} src={Icon} alt="Lock" />;
};
