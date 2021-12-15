import React from 'react';
import cx from 'classnames';
import style from 'components/layout/header/Notification/Notification.module.scss';

export const Notification: React.FC<{ countOfNotifications: number | string; className?: string }> =
	({ countOfNotifications, className }) => {
		return <div className={cx(style.notification, className)}>{countOfNotifications}</div>;
	};
