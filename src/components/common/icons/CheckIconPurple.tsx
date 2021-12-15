import React from 'react';

import Icon from 'static/icons/CheckIconPurple.svg';

export const CheckIconPurple: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
