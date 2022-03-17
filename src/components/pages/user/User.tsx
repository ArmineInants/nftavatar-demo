import React from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';
import { range } from 'lodash';

import { Button } from 'components/common/buttons/Button/Button';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { Avatar } from 'components/common/Avatar/Avatar';
import { NotFound } from 'components/pages/notFound/NotFound';
import { Breadcrumbs } from 'components/common/Breadcrumbs/Breadcrumbs';
import { controller } from 'controllers/RootController';
import { viewportScrollTo } from 'utils/viewport';
import { getAvatarIconImageUrl } from 'utils/url';
import { ERoute } from 'enum/route';
import { langService } from 'services/LangService';
import novatarChild from 'static/images/novatarChild.png';
import blockedUserAvatar from 'static/images/blocked-user-avatar.png';
import { ReactComponent as AvatarDefault } from 'static/icons/AvatarIcon.svg';
import style from './User.module.scss';
import { SubscribeForUpdates } from 'components/pages/user/SubscribeForUpdates/SubscribeForUpdates'

export const User: React.FC = observer(() => {
	const {
		avatarId,
		walletId,
		userState,
		openSettingsModal,
		isProfileWalletEqualCurrentUserWallet,
		copyWalletToClipboard,
		isBlocked,
		maximumNovatars,
	} = controller.userProfile;
	const { isRegistered } = controller.currentUser;
	const isCurrentUserPage = isProfileWalletEqualCurrentUserWallet && isRegistered();

	const handleClickBuyAvatar = () => {
		setTimeout(() => {
			viewportScrollTo('avatar-reservation');
		}, 1000);
	};

	if (controller.userProfile.isPageNotFound()) {
		return <NotFound />;
	}

	return (
		<ConstrainedBox>
			<Breadcrumbs
				crumbs={[
					{
						text: 'Home page',
						link: ERoute.Main,
					},
					{
						text: 'My profile',
					},
				]}
			/>
			<div className={style.profile}>
				<div className={style.profile__card}>
					<Avatar
						wrapperClass={style.profile__card__avatar}
						src={isBlocked ? blockedUserAvatar : getAvatarIconImageUrl(avatarId)}
						elevation
					/>
					<div className={style.profile__card__myWallet}>MY WALLET</div>
					<div className={style.profile__card__nickname}>
						{walletId
							? `${walletId.substring(0, 4)}...${walletId.substring(
									walletId.length - 4,
									walletId.length
							  )}`
							: ''}
					</div>
					{isBlocked && (
						<div className={style.userPage__blockedAlert}>
							<p className="body-small-font">
								{isCurrentUserPage
									? langService.getTranslationByPath('user', 'yourAccountBlocked')
									: langService.getTranslationByPath('user', 'userBlocked')}
							</p>
						</div>
					)}
					<div className={style.profile__card__buttons}>
						<Button
							onClick={openSettingsModal}
							classNames={[style.profile__card__buttons__firstButton]}
							size="small"
							fontSize="small"
							heightToWidth="high"
							height={48}
						>
							Settings
						</Button>
						<Button
							onClick={copyWalletToClipboard}
							classNames={[style.profile__card__buttons__secondButton]}
							size="small"
							fontSize="small"
							buttonType="transparent"
							height={50}
						>
							Copy wallet
						</Button>
					</div>
				</div>
				<div className={style.profile__content}>
					<div className={style.profile__content__tabs}>
						<button
							className={cx(style.profile__content__tabs__tab, {
								[style.profile__content__tabs__tab_active]: true,
							})}
						>
							All Novatars
						</button>
						<button className={style.profile__content__tabs__tab}>
							Minted Novatars
						</button>
					</div>
					<h1 className={style.profile__content__title}>
						My Novatars
						{!!userState?.reserved && (
							<span className={style.profile__content__title__count}>
								{userState.reserved}
							</span>
						)}
					</h1>
					{isCurrentUserPage && (
						<>
							<p className={style.profile__content__description}>
								Here you will see all the bought Novatars, they will appear after
								the transaction completes on the blockchain. In case you will not
								see your Novatar immediately after buying it, please wait a bit or
								follow the status change of your transaction on the blockchain.
							</p>
							<div className={style.profile__content__avatars}>
								<div className={style.profile__content__avatars__buttonWrapper}>
									<div className={style.border} />
									<Button
										buttonType="transparent"
										accent
										to="/"
										onClick={handleClickBuyAvatar}
									>
										<AvatarDefault
											className={
												style.profile__content__avatars__buttonWrapper__icon
											}
										/>
										Buy an avatar
									</Button>
								</div>
								{userState.tokens.map((_, index) => (
									<div key={index} className={style.profile__content__avatars__avatar} />
								))}
								{range(userState.reserved - userState.tokens.length).map((_, index) => (
									<div key={index} className={style.profile__content__avatars__avatar}>
										<div className={style.border} />
										<img src={novatarChild} alt={'Novatar child'} />
										<div className={style.mintSoon}>
											<Button
												accent
												buttonType="default"
												disabled={true}
												size="small"
											>
												Mint is soon
											</Button>
										</div>
									</div>
								))}
								{range(maximumNovatars - userState.reserved).map((_, index) => (
									<div
										key={index}
										className={`${style.profile__content__avatars__avatar} ${style.child} ${style.blurred}`}
									>
										<div className={style.border} />
										<img
											src={novatarChild}
											alt={'Novatar child'}
											className={style.blurred}
										/>
									</div>
								))}
							</div>
							<div className={style.subscribeForUpdates}>
								<SubscribeForUpdates />
							</div>
						</>
					)}
				</div>
			</div>
		</ConstrainedBox>
	);
});
