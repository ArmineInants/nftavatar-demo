import React from 'react';
import cx from 'clsx';
import { Link } from 'react-router-dom';

import { SettingsIcon } from 'components/common/icons/SettingsIcon';
import style from 'components/common/Avatar/Avatar.module.scss';
// import {ReactComponent as AvatarWrapper} from './components/avatar-wrapper.svg';
import { ReactComponent as AvatarDedault } from 'static/icons/AvatarIcon.svg';

import { langService } from 'services/LangService';

import { ERoute } from 'enum/route';

interface IAvatarProps {
	src?: string;
	className?: string;
	wrapperClass?: string;
	settingsRoute?: ERoute;
	onClick?: () => void;
	elevation?: boolean;
}

export const Avatar: React.FC<IAvatarProps> = ({
	src,
	className,
	wrapperClass,
	settingsRoute,
	onClick,
	elevation = false,
}) => {
	return (
		<div className={cx(style['avatar-wrapper'], wrapperClass)}>
			{/* {wrapped && <AvatarWrapper className={style.wrapperSvg} />} */}
			<div
				className={cx(style.avatar, onClick && style['avatar--pointer'], className)}
				onClick={onClick}
			>
				{src ? (
					<img src={src} alt="Avatar" />
				) : (
					<AvatarDedault className={style.avatarDeafault} />
				)}
				{onClick && (
					<div className={cx(style.avatar__change, 'body-micro-font')}>
						{langService.getTranslationByPath('common', 'change')}
					</div>
				)}
			</div>
			{settingsRoute && (
				<Link to={settingsRoute}>
					<div className={style.avatar__settingsButton}>
						<SettingsIcon />
					</div>
				</Link>
			)}
			{elevation && <div className={style.avatar__evelation} />}
		</div>
	);
};
