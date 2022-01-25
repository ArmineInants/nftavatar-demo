import React from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';
import { Button } from 'components/common/buttons/Button/Button';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { controller } from 'controllers/RootController';
// import { EEntityType } from 'enum/entity';
import { getAvatarIconImageUrl } from 'utils/url';
// import { LinkIcon } from 'components/common/icons/LinkIcon';
import { ERoute } from 'enum/route';
// import { ReactComponent as BorderLeft } from 'static/icons/Border-left.svg';
// import { ReactComponent as BorderRight } from 'static/icons/Border-right.svg';
import { Balance } from 'components/pages/user/Balance/Balance';
import { Avatar } from 'components/common/Avatar/Avatar';
import { langService } from 'services/LangService';
import { NotFound } from 'components/pages/notFound/NotFound';
import { ContentLayout } from 'components/layout/contentLayout/ContentLayout';
// import { DragonSmartList } from 'components/lists/dragons/DragonSmartList';
// import { ShareIcon } from 'components/common/icons/ShareIcon';
// import { EDragonSmartListTheme } from 'enum/dragonList';
import blockedUserAvatar from 'static/images/blocked-user-avatar.png';
import style from 'components/pages/user/User.module.scss';
// import { Link } from 'react-router-dom';
import avatarLeft from './components/Avatar-left.png';
import avatarRight from './components/Avatar-right.png';
// import { viewportScrollTo } from 'utils/viewport';
import { DISCORD_LINK } from 'constants/socials';
import { ReactComponent as DiscordIcon } from 'static/icons/Socials/white/discord.svg';

// import { ReactComponent as CrackedEggIcon } from 'static/icons/CrackedEggIcon.svg';
// import { ReserveEggBlock } from 'components/pages/user/ReserveEggBlock/ReserveEggBlock';
// import { MintEggBlock } from 'components/pages/user/MintEggBlock/MintEggBlock';

export const User: React.FC = observer(() => {
	const {
		// nickname,
		avatarId,
		walletId,
		openSettingsModal,
		isProfileWalletEqualCurrentUserWallet,
		// totalDragons,
		copyWalletToClipboard,
		isBlocked,
	} = controller.userProfile;
	const { isRegistered } = controller.currentUser;
	// const { openShare } = controller.share;
	// const { userReservedEggs, reservationPending } = controller.home.reserveEggsController;
	const userReservedNovatars = 0;

	// const userTotalEggs =
	// 	userReservedEggs.random.count +
	// 	userReservedEggs.epic.count +
	// 	userReservedEggs.legendary.count;

	// TODO: Раскомментить когда будет норм бекенд рабочий механизм isLocked
	/*	const reservationPending =
		userReservedEggs.random.isLocked ||
		userReservedEggs.epic.isLocked ||
		userReservedEggs.legendary.isLocked;*/

	const isCurrentUserPage = isProfileWalletEqualCurrentUserWallet && isRegistered();

	if (controller.userProfile.isPageNotFound()) {
		return <NotFound />;
	}
	// const nickname = walletId;
	// console.log(nickname)

	// TODO: Раскомментить когда будут драконы
	// if (!dragonListController) return null;

	return (
		<ConstrainedBox>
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
								{/* <Link to={ERoute.CabinetSettings}> */}
								<Button
									onClick={openSettingsModal}
									classNames={[style.userPage__userButton]}
									size="small"
									fontSize="small"
									heightToWidth={'high'}
									widht={123}
									height={48}
								>
									Settings
								</Button>

								{/* </Link> */}
								<Button
									onClick={async () => copyWalletToClipboard()}
									classNames={[style.userPage__userButton]}
									size="small"
									fontSize="small"
									buttonType={'transparent'}
									// heightToWidth={'high'}
									// widht={152}
									height={48}
								>
									Copy wallet
								</Button>
							</div>
						</div>
					</div>
					{/* TODO убери false когда пройдет стадия продажи */}
					{isCurrentUserPage && false && (
						<div className={style.userPage__balanceWrapper}>
							<Balance />
						</div>
					)}
				</div>

				{isCurrentUserPage && (
					<div className={style.reservedEggs}>
						<h2 className={cx('headline-small-font', 'sky-font-color', style.title)}>
							MY NOVATARS
						</h2>
						{!userReservedNovatars && (
							<div className={style.buyBlock}>
								{/* <BorderLeft /> */}
								<img src={avatarLeft} className={style.left} />
								<div className={style.buyTopBlock}>
									<div className={style.center}>
										<h1>find YOUR avatar</h1>
										<p className={'body-font-18'}>
											Find your unique avatar among thousands of unique
											characters in the Novatar. See how your baby avatar ages
											on the blockchain to an adult.
										</p>
										{/* <Link to={ERoute.Main} onClick={() => setTimeout(() => viewportScrollTo('avatar-reservation'), 100)}>
												<Button
													onClick={() => ''}
													classNames={[style.userPage__userButton]}
													size="small"
													fontSize="small"
													heightToWidth={'high'}
													height={64}
													widht={176}
												>
													Buy avatar
												</Button>
											</Link> */}
										<a
											href={DISCORD_LINK}
											target={'_blank'}
											rel="noreferrer"
											id={'join discord'}
											className={style.discordBtn}
										>
											<Button
												// buttonType="void"
												size="small"
												disabled={false}
												onClick={() => ''}
												isLoading={false}
												widht={248}
												height={64}
												// brackets
											>
												<>
													<DiscordIcon className={style.btnIcon} />
													<span>Join OUR discord</span>
												</>
											</Button>
										</a>
									</div>
								</div>
								<img src={avatarRight} className={style.right} />
								{/* <BorderRight /> */}
							</div>
						)}
						{/* <ReserveEggBlock
								userReservedEggs={userReservedEggs}
								isPending={reservationPending.pending}
							/>
							{userTotalEggs > 0 && <MintEggBlock userReservedEggs={userTotalEggs} />} */}
					</div>
				)}

				{/*<div className={style.noEgg}>*/}
				{/*	<CrackedEggIcon className={style.eggIcon} />*/}
				{/*	<div className={cx('headline-semi-small-font', style.noEggTitle)}>*/}
				{/*		You have no eggs*/}
				{/*	</div>*/}
				{/*	<div className={style.noEggText}>*/}
				{/*		Visit the marketplace to buy your NFT egg!*/}
				{/*	</div>*/}
				{/*</div>*/}

				{/* TODO: раскомменть после продажи яиц */}
				{/*<DragonSmartList*/}
				{/*	theme={EDragonSmartListTheme.DARK_BG}*/}
				{/*	listController={dragonListController}*/}
				{/*	// isDummy*/}
				{/*/>*/}

				{/* TODO: раскомменть после продажи яиц */}
				{/* {dragonListController.isFirstLoad ? (
					<BackdropLoader />
				) : dragonListController.state === EAsyncState.SUCCESS &&
				  totalDragons === 0 &&
				  isCurrentUserPage ? (
					<NotFoundBanner
						icon={<DragonIcon width={56} height={56} color="#C0C0C0" />}
						title={langService.getTranslationByPath('user', 'dragons', 'noDragons')}
						subtitle={langService.getTranslationByPath(
							'user',
							'dragons',
							'noDragonsDescription'
						)}
						button={{
							to: `${ERoute.Marketplace}?${dragonListParamsToUrlParams({
								page: 1,
								from: 0,
								limit: dragonsLimit,
								status: [EDragonStatus.Selling],
							})}`,
							text: langService.getTranslationByPath('user', 'dragons', 'buyDragon'),
						}}
					/>
				) : (
					<DragonSmartList
						theme={EDragonSmartListTheme.DARK_BG}
						listController={dragonListController}
						onCardActionClick={dragonListController.onCardActionClick}
						isBackdropLoaderVisible
					>
						{isCurrentUserPage &&
							totalDragons &&
							totalDragons > 0 &&
							(totalDragons === 1 ? <AddDragonCard /> : <BreedDragonCard />)}
					</DragonSmartList>
				)} */}

				{/* {!isCurrentUserPage && (
					<Button
						onClick={() => {
							openReportModal();
						}}
						classNames={[style.userPage__userButton, style.userPage__reportButton]}
						icon={{
							component: <WarningIcon fill={'#97979B'} />,
							side: 'left',
							gap: 6,
						}}
						elevation={false}
					>
						{langService.getTranslationByPath('user', 'reportUser')}
					</Button>
				)} */}
			</ContentLayout>
		</ConstrainedBox>
	);
});
