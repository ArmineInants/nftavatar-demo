import React from 'react';
import cx from 'classnames';

import styles from 'components/common/GradientText/GradientText.module.scss';

interface GradientTextProps {
	svg?: string;
	svgClass?: string;
	wrapperClass?: string;
	variant?: 'primary' | 'secondary' | 'default';
}

export const GradientText: React.FC<GradientTextProps> = ({
	svg,
	svgClass,
	wrapperClass,
	variant = 'primary',
	children,
}) => {
	return (
		<span
			className={cx(
				styles['gradient'],
				variant !== 'default' && `highlight-font-color-${variant}`,
				wrapperClass
			)}
		>
			{children}
			<img src={svg} className={cx(styles['gradient__svg'], svgClass)} />
		</span>
	);
};
