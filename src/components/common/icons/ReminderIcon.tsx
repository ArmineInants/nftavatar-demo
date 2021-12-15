import React from 'react';

export const ReminderIcon: React.FC<{
	className?: string;
}> = ({ className }) => (
	<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
		<rect
			x="1"
			y="3"
			width="14"
			height="11"
			rx="3"
			stroke="#ADAEC1"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
		<rect x="4" width="2" height="6" rx="1" fill="#ADAEC1" />
		<rect x="10" width="2" height="6" rx="1" fill="#ADAEC1" />
	</svg>
);
