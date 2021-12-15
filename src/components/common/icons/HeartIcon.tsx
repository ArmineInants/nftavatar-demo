import React from 'react';

import Filled from 'static/icons/HeartIconFilled.svg';
import Empty from 'static/icons/HeartIconEmpty.svg';
import Pink from 'static/icons/HeartIconPink.svg';

export const HeartIconEmpty: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Empty} />;
};

export const HeartIconFilled: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Filled} />;
};

export const HeartIconPink: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={Pink} />;
};
