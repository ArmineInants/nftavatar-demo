import React from 'react';

export const AngleBottomIcon: React.FC<{
	className?: string;
}> = ({ className }) => {
	return (
		<svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none">
			<path
				fillRule="evenodd"
				clipRule="evenodd"
				d="M12.5303 5.96967C12.8232 6.26256 12.8232 6.73744 12.5303 7.03033L8.53033 11.0303C8.23744 11.3232 7.76256 11.3232 7.46967 11.0303L3.46967 7.03033C3.17678 6.73744 3.17678 6.26256 3.46967 5.96967C3.76256 5.67678 4.23744 5.67678 4.53033 5.96967L8 9.43934L11.4697 5.96967C11.7626 5.67678 12.2374 5.67678 12.5303 5.96967Z"
				fill="#97979B"
			/>
		</svg>
	);
};
