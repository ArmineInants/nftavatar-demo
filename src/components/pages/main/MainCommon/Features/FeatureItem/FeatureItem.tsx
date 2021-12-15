import React from 'react';
import cx from 'classnames';

import styles from 'components/pages/main/MainCommon/Features/FeatureItem/FeatureItem.module.scss';

interface FeatureItemProps {
	title: string;
	description: string;
	isActive: boolean;
	onClick: () => void;
}

export const FeatureItem: React.FC<FeatureItemProps> = ({
	title,
	description,
	onClick,
	isActive,
}) => {
	return (
		<div
			className={cx(styles['feature'], isActive && styles['active'])}
			onClick={onClick}
			role="button"
			tabIndex={0}
			aria-pressed="false"
		>
			<h4
				className={cx(
					styles['feature__title'],
					'headline-semi-micro-font',
					'primary-font-color'
				)}
			>
				{title}
			</h4>
			<p className={cx(styles['feature__desc'], 'body-medium-font', 'moon-font-color')}>
				{description}
			</p>
		</div>
	);
};
