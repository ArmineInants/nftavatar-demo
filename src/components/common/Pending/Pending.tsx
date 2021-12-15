import React from 'react';
import cx from 'classnames';

import style from 'components/common/Pending/Pending.module.scss';
import { Loader } from 'components/common/Loader/Loader';

export const Pending: React.FC = () => {
	return (
		<div className={style.pendingWrapper}>
			<Loader size={13} />
			<span className={cx('button-micro-font', style.text)}>Pending</span>
		</div>
	);
};
