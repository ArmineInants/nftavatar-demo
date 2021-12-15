import React from 'react';
import cx from 'classnames';
import { CheckIcon } from 'components/common/icons/toast/CheckIcon';
import { CrossIcon } from 'components/common/icons/toast/CrossIcon';

import style from 'components/utils/ToastBody/ToastBody.module.scss';

export const ToastBody: React.FC<{ text: string; type: 'success' | 'error' }> = ({
	text,
	type,
}) => {
	return (
		<div className={cx(style.toastBody, style.type)}>
			{type === 'success' ? <CheckIcon /> : <CrossIcon />}
			<span>{text}</span>
		</div>
	);
};
