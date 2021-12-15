import React from 'react';

interface RightArrowIconProps {
	fill?: string;
	className?: string;
	width?: number;
	height?: number;
}

export const RightArrowIcon: React.FC<RightArrowIconProps> = ({
	fill = 'white',
	className,
	width = 24,
	height = 24,
}) => {
	return (
		<svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="none">
			<path
				fillRule="evenodd"
				clipRule="evenodd"
				d="M13.7071 4.29289C13.3166 3.90237 12.6834 3.90237 12.2929 4.29289C11.9024 4.68342 11.9024 5.31658 12.2929 5.70711L17.5858 11L4 11C3.44772 11 3 11.4477 3 12C3 12.5523 3.44772 13 4 13H17.5858L12.2929 18.2929C11.9024 18.6834 11.9024 19.3166 12.2929 19.7071C12.6834 20.0976 13.3166 20.0976 13.7071 19.7071L20.7071 12.7071C21.0976 12.3166 21.0976 11.6834 20.7071 11.2929L13.7071 4.29289Z"
				fill={fill}
				fillOpacity="1"
			/>
		</svg>
	);
};
