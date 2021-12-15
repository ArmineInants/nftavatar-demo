import React from 'react';
import cx from 'classnames';

import { Button } from 'components/common/buttons/Button/Button';
import { PlusIcon } from 'components/common/icons/PlusIcon';
import styles from 'components/common/NotFoundBanner/NotFoundBanner.module.scss';

interface NotFoundBannerProps {
	icon?: React.ReactNode;
	title?: string;
	subtitle?: string;
	button?: {
		text: string;
		to?: string;
		onClick?: () => void;
	};
}

export const NotFoundBanner: React.FC<NotFoundBannerProps> = ({
	icon,
	title,
	subtitle,
	button,
}) => (
	<div className={styles['banner']}>
		{icon && <span className={styles['banner__icon']}>{icon}</span>}
		{title && <h4 className="headline-semi-small-font sky-font-color">{title}</h4>}
		{subtitle && (
			<span className={cx('body-medium-font', 'moon-font-color', styles['banner__subtitle'])}>
				{subtitle}
			</span>
		)}
		{button && (button.to || button.onClick) && (
			<Button
				to={button.to}
				classNames={[styles['banner__button']]}
				onClick={button.onClick}
				size="medium"
				fontSize="small"
				buttonType="void"
				icon={{
					component: <PlusIcon color="#fff" />,
					side: 'left',
					gap: 6,
				}}
			>
				{button.text}
			</Button>
		)}
	</div>
);
