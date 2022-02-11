import React from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';
import { Button } from 'components/common/buttons/Button/Button';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { controller } from 'controllers/RootController';
import { getAvatarIconImageUrl } from 'utils/url';
import { ERoute } from 'enum/route';
// import { Balance } from 'components/pages/user/Balance/Balance';
import { Avatar } from 'components/common/Avatar/Avatar';
import { langService } from 'services/LangService';
import { NotFound } from 'components/pages/notFound/NotFound';
import { ContentLayout } from 'components/layout/contentLayout/ContentLayout';
import blockedUserAvatar from 'static/images/blocked-user-avatar.png';
import style from 'components/pages/user/User.module.scss';
// import avatar from './components/Avatar.jpg';
import avatarsBg from './components/Avatars-bg.png';
import avatarsBgTab from './components/Avatars-bg-tablet.png';
import avatarsBgMob from './components/Avatars-bg-mob.png';
import { DISCORD_LINK } from 'constants/socials';
import { ReactComponent as DiscordIcon } from 'static/icons/Socials/white/discord.svg';
import { WhitelistBlock } from './Wishlist/WhitelistBlock';
import ellipse1 from './components/Ellipse-left.svg';
import ellipse2 from './components/Ellipse-right.svg';
import { mainScreenVideoPath, mainScreenVideoPoster } from 'constants/static';

export const User: React.FC = observer(() => {
	const {
		avatarId,
		walletId,
		openSettingsModal,
		isProfileWalletEqualCurrentUserWallet,
		copyWalletToClipboard,
		isBlocked,
	} = controller.userProfile;
	const { isRegistered } = controller.currentUser;
	const userReservedNovatars = 0;
	const isCurrentUserPage = isProfileWalletEqualCurrentUserWallet && isRegistered();

	if (controller.userProfile.isPageNotFound()) {
		return <NotFound />;
	}

	return (
		<ConstrainedBox
			wrapperClass={cx({
				[style.content_hidden]: !isCurrentUserPage,
			})}
		>
			<ContentLayout
				breadcrumbs={[
					{
						text: 'Home page',
						link: ERoute.Main,
					},
					{
						text: 'My profile',
					},
				]}
				isBreadcrumbsVisible={true}
			>
				<div className={style.userPage__header}>
					<img alt={''} src={ellipse1} className={style.ellipse1} />
					<img alt={''} src={ellipse2} className={style.ellipse2} />
					<div className={style.userPage__userInfo}>
						<div className={style.userPage__avatarWrapper}>
							<Avatar
								src={
									isBlocked ? blockedUserAvatar : getAvatarIconImageUrl(avatarId)
								}
								settingsRoute={undefined}
								elevation
							/>
						</div>
						<div className={style.userPage__nameAndButtons}>
							<div>
								<div className={style.myWallet}>MY WALLET</div>
								<h4 className={cx('body-font-18', style.nickname)}>
									{walletId
										? `${walletId.substring(0, 4)}...${walletId.substring(
												walletId.length - 5,
												walletId.length
										  )}`
										: ''}
								</h4>
							</div>
							{isBlocked && (
								<div className={style.userPage__blockedAlert}>
									<p className="body-small-font">
										{isCurrentUserPage
											? langService.getTranslationByPath(
													'user',
													'yourAccountBlocked'
											  )
											: langService.getTranslationByPath(
													'user',
													'userBlocked'
											  )}
									</p>
								</div>
							)}
							<div className={style.userPage__userButtons}>
								<Button
									onClick={openSettingsModal}
									classNames={[style.userPage__userButton]}
									size="small"
									fontSize="small"
									heightToWidth={'high'}
									width={123}
									height={48}
								>
									Settings
								</Button>
								<Button
									onClick={async () => copyWalletToClipboard()}
									classNames={[style.userPage__userButton]}
									size="small"
									fontSize="small"
									buttonType={'transparent'}
									height={48}
								>
									Copy wallet
								</Button>
							</div>
						</div>
					</div>
					{/* {isCurrentUserPage && false && (
						<div className={style.userPage__balanceWrapper}>
							<Balance />
						</div>
					)} */}
				</div>
				{!!isCurrentUserPage && <WhitelistBlock />}

				{isCurrentUserPage && (
					<div className={style.reservedNovatars}>
						<h2 className={cx('headline-small-font', 'sky-font-color', style.title)}>
							MY NOVATARS
						</h2>
						{!userReservedNovatars && (
							<>
								<picture className={style.avatarsBg}>
									<source srcSet={avatarsBgMob} media="(max-width: 767px)" />
									<source srcSet={avatarsBgTab} media="(max-width: 1279px)" />
									<img src={avatarsBg} alt={'Novatars'} loading={'lazy'} />
								</picture>
								<div className={style.buyBlock}>
									<video
										className={style.avatar}
										autoPlay
										muted={true}
										loop
										controls={false}
										preload="none"
										poster={mainScreenVideoPoster}
										playsInline
										// disablePictureInPicture
									>
										<source
											src={mainScreenVideoPath + '#t=0.1'}
											type="video/mp4"
										/>
									</video>
									{/* <img src={avatar} className={style.avatar} loading={'lazy'} /> */}
									<div className={style.buyTopBlock}>
										<div className={style.center}>
											<h1>
												get YOUR <br /> avatar
											</h1>
											<p className={'body-font-18'}>
												Buy your unique avatar and get your new meta
												identity to represent you in virtual world. See how
												your baby avatar ages on the blockchain to an adult
												avatar.
											</p>
											<a
												href={DISCORD_LINK}
												target={'_blank'}
												rel="noreferrer"
												id={'join discord'}
												className={style.discordBtn}
											>
												<Button
													size="small"
													disabled={false}
													onClick={() => ''}
													isLoading={false}
													width={248}
													height={64}
												>
													<>
														<DiscordIcon className={style.btnIcon} />
														<span>Join OUR discord</span>
													</>
												</Button>
											</a>
										</div>
									</div>
								</div>
							</>
						)}
					</div>
				)}
			</ContentLayout>
		</ConstrainedBox>
	);
});
