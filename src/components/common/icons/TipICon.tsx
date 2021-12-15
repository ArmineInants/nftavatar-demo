import React from 'react';

export const TipIcon: React.FC<{ className?: string }> = ({ className }) => {
	return (
		<svg className={className} width="14" height="14" viewBox="0 0 14 14" fill="none">
			<path
				fillRule="evenodd"
				clipRule="evenodd"
				d="M7 14C10.866 14 14 10.866 14 7C14 3.13401 10.866 0 7 0C3.13401 0 0 3.13401 0 7C0 10.866 3.13401 14 7 14ZM7 4C7.55228 4 8 3.55228 8 3C8 2.44772 7.55228 2 7 2C6.44772 2 6 2.44772 6 3C6 3.55228 6.44772 4 7 4ZM5.5 5C5.22386 5 5 5.22386 5 5.5C5 5.63693 5.0366 5.73679 5.09757 5.80953C5.21393 5.94837 5.3579 6.06312 5.49829 6.17502C5.77085 6.39227 6.02994 6.59879 6.0475 6.95006L6.2 10C6.2 10.5523 6.49988 11 7 11C7.50012 11 7.8 10.5523 7.8 10L8 6C8 5.44772 7.55228 5 7 5H5.5Z"
				fill="#D9D9D9"
			/>
		</svg>
	);
};
