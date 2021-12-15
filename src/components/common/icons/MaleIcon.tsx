import React from 'react';

import Icon from 'static/icons/MaleIcon.svg';

export const MaleIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Icon} />;
};
