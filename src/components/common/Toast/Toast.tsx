import React from 'react';
import { ToastContainer } from 'react-toastify';
import cx from 'classnames';
import style from 'components/common/Toast/Toast.module.scss';

export const Toast: React.FC = () => {
	return (
		<ToastContainer
			position="bottom-right"
			toastClassName={style.toast}
			bodyClassName={cx('body-medium-font', 'primary-font-color', style.toast__body)}
			progressClassName={style.toast__progressBar}
			pauseOnHover={true}
			autoClose={5000}
		/>
	);
};
