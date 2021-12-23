import React from 'react';

import style from 'components/layout/header/HeaderAvatar/HeaderAvatar.module.scss';
import defaultAvatar from 'static/icons/Header/UserIcon.svg';

interface HeaderAvatarProps {
	url: string;
	size?: number;
}

export const HeaderAvatar: React.FC<HeaderAvatarProps> = ({ url, size }) => {
	return (
		<div className={style.avatar}>
			<img
				style={{ width: size, height: size }}
				className={style.avatar__image}
				// src={url}
				src={defaultAvatar}
				alt="Avatar"
			/>
		</div>
	);
};
