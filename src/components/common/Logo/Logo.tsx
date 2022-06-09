import React from 'react';
import cx from 'clsx';
import { Link } from 'react-router-dom';

import Novatar from 'static/icons/Header/Novatar.svg';
import { ReactComponent as NovatarIcon } from 'static/icons/Header/Novatar.svg';
import logo2x from 'static/icons/Header/logo@2x.png';
import logoWebp2x from 'static/icons/Header/logo@2x.webp';
import Image from 'components/common/Image';
import style from 'components/common/Logo/Logo.module.scss';

import { ERoute } from 'enum/route';

interface ILogoProps {
	className?: string;
	hoverPink?: boolean;
	onClick?: (e: any) => void;
	hiddenOnMobile?: boolean;
	withWishlistText?: boolean;
}

export const Logo: React.FC<ILogoProps> = ({
	className,
	onClick,
	hiddenOnMobile = false,
	withWishlistText = false,
  hoverPink = false,
}) => (
	<Link
		to={ERoute.Main}
		onClick={onClick}
		className={cx(style.logoContainer, className, {
			[style['logoContainer--hiddenOnMobile']]: hiddenOnMobile,
			[style.hoverPink]: hoverPink,
		})}
	>
		<div className={style.logoWrapper}>
			<Image
				alt="Novatar logo"
				className={style.logo}
				desktop={logo2x}
				desktop2x={logo2x}
				desktopWebp={logoWebp2x}
				desktopWebp2x={logoWebp2x}
			/>
		</div>
		{withWishlistText ? (
			<div className={style.rightBlock}>
				<img className={style.logoText} src={Novatar} alt="Novatar logo" />
				<div className={style.wishlistBlock}>
					<div className={style.mark} />
					You are on the wishlist
				</div>
			</div>
		) : (
			<NovatarIcon className={style.logoTextIcon} />
		)}
	</Link>
);
