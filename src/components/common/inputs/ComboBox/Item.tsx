import React from 'react';

interface ItemProps extends React.HTMLAttributes<HTMLDivElement> {
	value: number | string;
	isActive?: boolean;
}

export const Item: React.FC<ItemProps> = ({ children }) => {
	return <div>{children}</div>;
};
