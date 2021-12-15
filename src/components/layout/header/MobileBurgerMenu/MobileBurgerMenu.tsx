import React, { useEffect } from 'react';
import cx from 'classnames';
import { ReactComponent as BurgerIcon } from 'static/icons/Header/BurgerIcon.svg';
import { ReactComponent as CrossIcon } from 'static/icons/Header/CrossIcon.svg';
import style from 'components/layout/header/MobileBurgerMenu/MobileBurgerMenu.module.scss';
import { COMMON_PATHS } from 'utils/navigation';
import { Link } from 'react-router-dom';
import { HeaderAvatar } from 'components/layout/header/HeaderAvatar/HeaderAvatar';
import { getAvatarIconImageUrl } from 'utils/url';
import { controller } from 'controllers/RootController';
// import ThreeLines from 'static/icons/Header/ThreeLines.svg';
import { observer } from 'mobx-react-lite';
// import { ERoute } from 'enum/route';
import { langService } from 'services/LangService';
import { CURRENT_YEAR } from 'constants/constants';
// import { Notification } from 'components/layout/header/Notification/Notification';
import { browserType } from 'utils/browser';
import { EBrowser } from 'enum/browser';
import { Button } from 'components/common/buttons/Button/Button';
import { MetamaskConnection } from '../MetaMaskConnection/MetamaskConnection';
import { web3Controller } from 'controllers/Web3Controller';
import { Socials } from 'components/common/Socials/Socials';
import { ERoute } from 'enum/route';
// import { Loader } from 'components/common/Loader/Loader';

export const MobileBurgerMenu: React.FC<{
	isOpenedMenu: boolean;
	setIsOpenedMenu: (value: boolean) => void;
}> = observer(({ isOpenedMenu, setIsOpenedMenu }) => {
	const { gameStartHandler } = controller;
	const { currentPage } = controller.router;
	const { isRegistered, avatarId, /* balance, */ nickname } = controller.currentUser;
	//const { getCountOfMessages } = controller.chat;
	const { walletStatus } = web3Controller;

	useEffect(() => {
		setIsOpenedMenu(false);
	}, [isRegistered()]);

	useEffect(() => {
		const body = document.body;

		if (isOpenedMenu) {
			body.classList.add('modal-open');
		} else {
			body.classList.remove('modal-open');
		}
	}, [isOpenedMenu]);

	useEffect(() => {
		setIsOpenedMenu(false);
	}, [currentPage]);
	const isSafari = browserType() === EBrowser.Safari;
	return (
		<div className={style.mobileBurgerMenu}>
			<div
				onClick={() => setIsOpenedMenu(!isOpenedMenu)}
				className={cx(
					style.mobileBurgerMenu__icon,
					style['mobileBurgerMenu__icon--whiteStroke']
				)}
			>
				{isOpenedMenu ? <CrossIcon /> : <BurgerIcon />}
			</div>
			{/*{!!getCountOfMessages && (
				<Notification
					className={style.notifications}
					countOfNotifications={getCountOfMessages}
				/>
			)}*/}
			<div
				className={cx(
					style.mobileBurgerMenu__bodyWrapper,
					isOpenedMenu && style.active,
					isSafari && style.safariFix
				)}
			>
				<div className={style.mobileBurgerMenu__body}>
					{isRegistered() && (
						<>
							<div className={style.userBar}>
								<HeaderAvatar size={64} url={getAvatarIconImageUrl(avatarId)} />

								<div className={cx(style.userBar__info)}>
									<div className={style.userBar__nicknameWrapper}>
										<span
											className={cx(
												style.userBar__nickname,
												'body-semi-large-font',
												'overflow-ellipsis'
											)}
										>
											{nickname}
										</span>
									</div>
									<MetamaskConnection walletStatus={walletStatus} />
								</div>
							</div>

							{/*<div className={cx(style.totalEarned)}>
								<span className="moon-font-color body-medium-font">
									{langService.getTranslationByPath('common', 'totalEarned')}
								</span>
								<div className={style.totalEarned__amount}>
									<img
										className={style.totalEarned__amount__icon}
										src={ThreeLines}
									/>
									{balance.totalEarned !== null ? (
										<span className="primary-font-color body-large-font">
											{balance.totalEarned.toFixed(6)} ETH
										</span>
									) : (
										<Loader size={20} />
									)}
								</div>
							</div>*/}
						</>
					)}
					<ul className={style.mobileBurgerMenu__body__nav}>
						{COMMON_PATHS.map((path, index) => (
							<li key={index}>
								<Link
									onClick={() => setIsOpenedMenu(false)}
									className={style.mobileBurgerMenu__body__nav__item}
									to={path.isExternalUrl ? { pathname: path.url } : path.url}
									{...(path.isTargetBlank && {
										target: '_blank',
										rel: 'noreferrer',
									})}
								>
									<div
										className={cx(
											style.mobileBurgerMenu__body__nav__item__icon
										)}
									>
										{path.icon}
									</div>
									<span
										className={cx(
											'body-large-font',
											style.mobileBurgerMenu__body__nav__item__text
										)}
										{...(path.id && { id: path.id })}
									>
										{path.name}
										{/*<div
											className={cx(style.notification, {
												[style['notification--showed']]:
													path.url === ERoute.Arena &&
													!!getCountOfMessages,
											})}
										/>*/}
									</span>
								</Link>
							</li>
						))}
					</ul>
					{!isRegistered() && (
						<Button
							classNames={[style.mobileBurgerMenu__body__connectButton]}
							onClick={gameStartHandler}
							size="large"
							fontSize="large"
							buttonType="void"
							fullWidth={true}
							icon
						>
							{langService.getTranslationText(
								(path) => path('common', 'connectWallet'),
								(t) => t('wallet')
							)}
						</Button>
					)}
				</div>
				<div className={style.mobileBurgerMenu__footer}>
					<Socials theme="short" />
					<div>
						<Link
							onClick={() => setIsOpenedMenu(false)}
							className={cx(
								'body-micro-font',
								'moon-font-color',
								style.mobileBurgerMenu__footer__link
							)}
							to={ERoute.TermsOfUse}
							target="_blank"
							rel="noreferrer"
						>
							{langService.getTranslationByPath('pages', 'terms', 'title')}
						</Link>
						<Link
							onClick={() => setIsOpenedMenu(false)}
							className={cx(
								'body-micro-font',
								'moon-font-color',
								style.mobileBurgerMenu__footer__link
							)}
							to={ERoute.PrivacyPolicy}
							target="_blank"
							rel="noreferrer"
						>
							{langService.getTranslationByPath('pages', 'privacy', 'title')}
						</Link>
					</div>
					<span
						className={cx(
							'body-micro-font',
							'moon-font-color',
							style.mobileBurgerMenu__footer__rights
						)}
					>
						{`© ${CURRENT_YEAR} Novatar. All rights reserved.`}
					</span>
				</div>
			</div>
		</div>
	);
});
