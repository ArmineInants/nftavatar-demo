import React from 'react';
import cx from 'clsx';
import { Link } from 'react-router-dom';

import Novatar from 'static/icons/Header/Novatar.svg';
import LogoIcon from 'static/icons/Header/Logo.png';
import style from 'components/common/Logo/Logo.module.scss';

import { ERoute } from 'enum/route';

interface ILogoProps {
	className?: string;
	onClick?: (e: any) => void;
	hiddenOnMobile?: boolean;
}

export const Logo: React.FC<ILogoProps> = ({
	className,
    onClick,
    hiddenOnMobile = false,
}) => (
	<Link
	    to={ERoute.Main}
	    onClick={onClick}
	    className={cx(style.logoContainer, className, {
			[style['logoContainer--hiddenOnMobile']]: hiddenOnMobile
		})}
	>
		<img
			className={style.logo}
			src={LogoIcon}
			alt="Novatar logo"
		/>
		<img
			className={style.logoText}
			src={Novatar}
			alt="Novatar logo"
		/>
	</Link>
);
