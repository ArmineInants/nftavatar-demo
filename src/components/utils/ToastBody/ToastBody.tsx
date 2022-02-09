import React from 'react';
import cx from 'classnames';
import { ReactComponent as CheckIcon } from 'static/icons/Toast/success.svg';
import { ReactComponent as CrossIcon } from 'static/icons/Toast/error.svg';
import { ReactComponent as InfoIcon } from 'static/icons/Toast/info.svg';
import { ReactComponent as WarnIcon } from 'static/icons/Toast/warning.svg';
import { ReactComponent as DateIcon } from 'static/icons/Toast/date.svg';

import style from 'components/utils/ToastBody/ToastBody.module.scss';

export const ToastBody: React.FC<{
	text: string;
	type: 'success' | 'date' | 'error' | 'info' | 'warning';
}> = ({ text, type }) => {
	const renderIconByType = () => {
		switch (type) {
			case 'error':
				return <CrossIcon />;
			case 'info':
				return <InfoIcon />;
			case 'warning':
				return <WarnIcon />;
			case 'date':
				return <DateIcon />;
			default:
				return <CheckIcon />;
		}
	};
	const renderClass = () => {
		switch (type) {
			case 'error':
				return style.error;
			case 'info':
				return style.info;
			case 'warning':
				return style.warnind;
			default:
				return style.success;
		}
	};
	return (
		<div className={cx(style.toastBody, renderClass())}>
			{renderIconByType()}
			<span>{text}</span>
		</div>
	);
};
