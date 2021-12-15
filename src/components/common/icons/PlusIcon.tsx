import React from 'react';
import cx from 'classnames';

export const PlusIcon: React.FC<{
	className?: string;
	color?: string;
	width?: number;
	height?: number;
}> = ({ className, color = '#7742ee', width = 17, height = 16 }) => (
	<svg className={cx(className)} width={width} height={height} viewBox="0 0 17 16" fill="none">
		<path
			fillRule="evenodd"
			clipRule="evenodd"
			d="M9.25 7.25V2.75C9.25 2.33579 8.91421 2 8.5 2C8.08579 2 7.75 2.33579 7.75 2.75V7.25H3.25C2.83579 7.25 2.5 7.58579 2.5 8C2.5 8.41421 2.83579 8.75 3.25 8.75H7.75V13.25C7.75 13.6642 8.08579 14 8.5 14C8.91421 14 9.25 13.6642 9.25 13.25V8.75H13.75C14.1642 8.75 14.5 8.41421 14.5 8C14.5 7.58579 14.1642 7.25 13.75 7.25H9.25Z"
			fill={color}
			fillOpacity="1"
		/>
	</svg>
);
