import React from 'react';

import Icon from 'static/icons/Header/TransactionsIcon.svg';

export const TransactionsIcon: React.FC<{ className?: string }> = ({ className }) => {
	return <img alt="transactions" className={className} src={Icon} />;
};
