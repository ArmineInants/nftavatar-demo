import React from 'react';
// import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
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
// import { PROJECT_NAME } from 'constants/constants';
import { controller } from 'controllers/RootController';
import { Socials } from 'components/common/Socials/Socials';
import { Logo } from 'components/common/Logo/Logo';

export const Header: React.FC = observer(() => {
	const { isOnTop, setIsOnTop, isOpenedMenu, setIsOpenedMenu } = controller.layout;

	const changeStylesWhenIsOnTop = throttle(() => {
		const bodyCoordinates = document.body.getBoundingClientRect();
		setIsOnTop(bodyCoordinates.y === 0);
	}, 120);

	// const showMobileLogo = controller?.router?.currentPage === ERoute.Main ? !isOnTop : true;
	const showFilledMenu = isOpenedMenu ? true : !isOnTop;
	return (
		<>
			<WindowHandler event={EWindowEvent.scroll} callback={changeStylesWhenIsOnTop} />
			<header
				className={cx(
					style.headerWrapper,
					showFilledMenu && style['headerWrapper--scrolled'],
					isOpenedMenu && style['headerWrapper--openMenu'],
					style['headerWrapper--transparent']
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
						<Logo className={style.logoOuther} hiddenOnMobile />
						<div className={cx(style.navigationWrapper, 'hidden-tablet')}>
							<Navigation />
						</div>
						{/* <div className={cx(style.mobileLogo)}>
							<Link
								onClick={() => {
									setIsOpenedMenu(false);
								}}
								to={ERoute.Main}
							>
								<img
									className={style.logo}
									src={Novatar}
									alt="Novatar logo"
									width={173}
									height={19}
								/>
							</Link>
						</div> */}
						<div className={style.userStateAndSocials}>
							<div className={cx(style.headerSocials, 'hidden-mobile')}>
								<Socials theme="short" />
							</div>
							<UserState />
						</div>
					</div>
				</ConstrainedBox>
			</header>
		</>
	);
});
