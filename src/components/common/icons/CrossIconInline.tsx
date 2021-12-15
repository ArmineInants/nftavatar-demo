import React from 'react';

import Icon from 'static/icons/CrossIconInline.svg';

export const CrossIconInline: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
