import React, { useRef } from 'react';
import style from 'components/layout/header/Header.module.scss';
import { observer } from 'mobx-react-lite';
import { UserState } from 'components/layout/header/userState/UserState';
import { Navigation } from 'components/layout/header/Navigation/Navigation';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import cx from 'classnames';
import { WindowHandler } from 'components/utils/WindowHandler/WindowHandler';
import { EWindowEvent } from 'enum/windowEvents';
import { throttle } from 'lodash';
import { MobileBurgerMenu } from 'components/layout/header/MobileBurgerMenu/MobileBurgerMenu';
import { controller } from 'controllers/RootController';
import { Socials, socialTypes } from 'components/common/Socials/Socials';
import { Logo } from 'components/common/Logo/Logo';
import { mobile } from 'constants/CSS';

export const Header: React.FC<{width: number}> = observer(({width}) => {
	const {
		isOnTop,
		setIsOnTop,
		isOpenedMenu,
		setIsOpenedMenu,
	} = controller.layout;
	const { isRegistered, isInWishlist } = controller.currentUser;
	const scrollTopRef = useRef(0);

	const changeStylesWhenIsOnTop = throttle(() => {
		const bodyCoordinates = document.body.getBoundingClientRect();

		if (bodyCoordinates.top > scrollTopRef.current) {
			setIsOnTop(false);
		} else if (bodyCoordinates.top < scrollTopRef.current) {
			setIsOnTop(true);
		}

		scrollTopRef.current = bodyCoordinates.top;
	}, 120);

	const showFilledMenu = isOpenedMenu ? true : !isOnTop;
	const iconsList = width <= mobile
		? [socialTypes.twitter, socialTypes.discord]
		: [socialTypes.twitter, socialTypes.discord, socialTypes.instagram];

	return (
		<>
			<WindowHandler event={EWindowEvent.scroll} callback={changeStylesWhenIsOnTop} />
			<header
				className={cx(
					style.headerWrapper,
					showFilledMenu && style['headerWrapper--scrolled'],
					isOpenedMenu && style['headerWrapper--openMenu'],
					style['headerWrapper--transparent'],
					isOnTop ? style.hidden : style.visible,
				)}
			>
				<ConstrainedBox>
					<div className={style.menuWrapper}>
						<div className={style.burger}>
							<MobileBurgerMenu
								isOpenedMenu={isOpenedMenu}
								setIsOpenedMenu={setIsOpenedMenu}
							/>
						</div>
						<Logo
							className={style.logoOuther}
							hiddenOnMobile
							withWishlistText={isRegistered() && isInWishlist ? true : false}
						/>
						<div className={cx(style.navigationWrapper, 'hidden-tablet')}>
							<Navigation />
						</div>
						<div className={style.userStateAndSocials}>
							<div className={style.headerSocials}>
								<Socials
									iconsList={iconsList}
									theme="bordered"
									withAdaptive
								/>
							</div>
							<UserState />
						</div>
					</div>
				</ConstrainedBox>
			</header>
		</>
	);
});
