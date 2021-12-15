import React from 'react';

export const CloudIcon: React.FC<{ width?: number; height?: number; color?: string }> = ({
	width = 24,
	height = 24,
	color = '#1A1C23',
}) => (
	<svg width={width} height={height} viewBox="0 0 24 24" fill="none">
		<path
			d="M5.12182 14.2305C3.03626 9.25325 6.79056 3.75 12.3971 3.75H12.7268C16.9017 3.75 20.25 7.03536 20.25 11.044C20.25 15.5563 16.4818 19.25 11.7887 19.25H3.76916C3.7669 19.25 3.76482 19.2498 3.7629 19.2495L5.77088 17.6816L5.3093 17.0905L5.77088 17.6816C6.12087 17.4084 6.25386 16.9321 6.07792 16.5123L5.12182 14.2305Z"
			stroke={color}
			strokeWidth="1.5"
			strokeLinejoin="round"
		/>
	</svg>
);
