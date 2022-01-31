import React from 'react';

import style from 'components/layout/header/HeaderAvatar/HeaderAvatar.module.scss';
import defaultAvatar from 'static/icons/Header/UserIcon.svg';
import cx from 'classnames';

interface HeaderAvatarProps {
	url: string;
	size?: number;
	visibleMob?: boolean;
}

export const HeaderAvatar: React.FC<HeaderAvatarProps> = ({ url, size, visibleMob = false }) => {
	return (
		<div className={cx(style.avatar, !visibleMob && 'hidden-mobile')}>
			<img
				style={{ width: size, height: size }}
				className={cx(style.avatar__image, !visibleMob && 'hidden-mobile')}
				// src={url}
				src={defaultAvatar}
				alt="Avatar"
			/>
		</div>
	);
};
