import React from 'react';

import Icon from 'static/icons/EditIcon.svg';

export const EditIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
