import React from 'react';

import Icon from 'static/icons/CrossIcon.svg';

export const CrossIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
