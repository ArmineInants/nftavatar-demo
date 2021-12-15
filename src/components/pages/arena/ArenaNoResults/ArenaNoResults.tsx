import React from 'react';
import cx from 'classnames';

import styles from 'components/pages/arena/ArenaNoResults/ArenaNoResults.module.scss';
import { PlusIcon } from 'components/common/icons/PlusIcon';
import { Button } from 'components/common/buttons/Button/Button';

interface ArenaNoResultsProps {
	wrapperClass?: string;
	icon?: React.ReactNode;
	title: string;
	subtitle?: string;
	button?: {
		text: string;
		onClick: () => void;
	};
}

export const ArenaNoResults: React.FC<ArenaNoResultsProps> = ({
	wrapperClass,
	icon,
	title,
	subtitle,
	button,
}) => {
	return (
		<div className={cx(styles.noResults, wrapperClass)}>
			{icon && <span className={styles.icon}>{icon}</span>}
			{title && <h4 className="headline-semi-micro-font primary-font-color">{title}</h4>}
			{subtitle && (
				<span className={cx('body-medium-font', 'moon-font-color', styles.subtitle)}>
					{subtitle}
				</span>
			)}
			{button && (
				<Button
					buttonType="void"
					classNames={[styles.button]}
					onClick={button.onClick}
					icon={{
						component: (
							<PlusIcon width={16} height={16} color="rgba(255, 255, 255, 0.6)" />
						),
						side: 'left',
						gap: 6,
					}}
				>
					{button.text}
				</Button>
			)}
		</div>
	);
};
