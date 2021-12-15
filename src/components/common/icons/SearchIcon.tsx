import React from 'react';

import GrayIcon from 'static/icons/SearchIcon.svg';
import BlackIcon from 'static/icons/SearchIconBlack.svg';

export const SearchIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={GrayIcon} />;
};

export const SearchIconBlack: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="" className={className} src={BlackIcon} />;
};
