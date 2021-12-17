import React from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';
import { Button } from 'components/common/buttons/Button/Button';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { controller } from 'controllers/RootController';
import { EEntityType } from 'enum/entity';
import { getAvatarIconImageUrl } from 'utils/url';
import { LinkIcon } from 'components/common/icons/LinkIcon';
import { ERoute } from 'enum/route';
import { ReactComponent as WarningIcon } from 'static/icons/WarningIcon.svg';
import { Balance } from 'components/pages/user/Balance/Balance';
import { Avatar } from 'components/common/Avatar/Avatar';
import { langService } from 'services/LangService';
import { NotFound } from 'components/pages/notFound/NotFound';
import { ContentLayout } from 'components/layout/contentLayout/ContentLayout';
// import { DragonSmartList } from 'components/lists/dragons/DragonSmartList';
import { ShareIcon } from 'components/common/icons/ShareIcon';
// import { EDragonSmartListTheme } from 'enum/dragonList';
import blockedUserAvatar from 'static/images/blocked-user-avatar.png';
import style from 'components/pages/user/User.module.scss';
// import { ReactComponent as CrackedEggIcon } from 'static/icons/CrackedEggIcon.svg';
import { ReserveEggBlock } from 'components/pages/user/ReserveEggBlock/ReserveEggBlock';
import { MintEggBlock } from 'components/pages/user/MintEggBlock/MintEggBlock';

export const User: React.FC = observer(() => {
	const {
		nickname,
		avatarId,
		walletId,
		openReportModal,
		// isProfileWalletEqualCurrentUserWallet,
		// totalDragons,
		copyWalletToClipboard,
		isBlocked,
	} = controller.userProfile;
	// const { isRegistered } = controller.currentUser;
	const { openShare } = controller.share;
	const { userReservedEggs, reservationPending } = controller.home.reserveEggsController;

	const userTotalEggs =
		userReservedEggs.random.count +
		userReservedEggs.epic.count +
		userReservedEggs.legendary.count;

	// TODO: Раскомментить когда будет норм бекенд рабочий механизм isLocked
	/*	const reservationPending =
		userReservedEggs.random.isLocked ||
		userReservedEggs.epic.isLocked ||
		userReservedEggs.legendary.isLocked;*/

	// const isCurrentUserPage = isProfileWalletEqualCurrentUserWallet && isRegistered();
	const isCurrentUserPage = false;

	if (controller.userProfile.isPageNotFound()) {
		return <NotFound />;
	}

	// TODO: Раскомментить когда будут драконы
	// if (!dragonListController) return null;

	return (
		<ConstrainedBox>
			<ContentLayout
				breadcrumbs={[
					{
						text: langService.getTranslationByPath('pages', 'main', 'title'),
						link: ERoute.Main,
					},
					{
						text: nickname === null ? '' : nickname,
					},
				]}
				isBreadcrumbsVisible={!isCurrentUserPage}
			>
				<div className={style.userPage__header}>
					<div className={style.userPage__userInfo}>
						<div className={style.userPage__avatarWrapper}>
							<Avatar
								src={
									isBlocked ? blockedUserAvatar : getAvatarIconImageUrl(avatarId)
								}
								settingsRoute={
									isCurrentUserPage ? ERoute.CabinetSettings : undefined
								}
								elevation
							/>
						</div>
						<div className={style.userPage__nameAndButtons}>
							<h4
								className={cx(
									'headline-semi-small-font',
									'sky-font-color',
									'overflow-ellipsis',
									style.nickname
								)}
							>
								{nickname}
							</h4>
							{isBlocked && (
								<div className={style.userPage__blockedAlert}>
									<p className="body-small-font lion-font-color">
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
									onClick={async () => copyWalletToClipboard()}
									classNames={[style.userPage__userButton]}
									size="small"
									fontSize="small"
									icon={{
										component: <LinkIcon />,
										side: 'left',
										gap: 6,
									}}
								>
									{langService.getTranslationByPath('user', 'copyAddress')}
								</Button>
								<Button
									onClick={() => openShare(EEntityType.USER, walletId)}
									classNames={[style.userPage__userButton]}
									size="small"
									fontSize="small"
									icon={{
										component: <ShareIcon />,
										side: 'left',
										gap: 6,
									}}
								>
									{langService.getTranslationByPath('share', 'title')}
								</Button>
							</div>
						</div>
					</div>
					{/* TODO убери false когда пройдет стадия продажи яиц */}
					{isCurrentUserPage && false && (
						<div className={style.userPage__balanceWrapper}>
							<Balance />
						</div>
					)}
				</div>

				{isCurrentUserPage && (
					<div className={style.reservedEggs}>
						<h2 className={cx('headline-small-font', 'sky-font-color', style.title)}>
							{langService.getTranslationByPath(
								'preSale',
								'UserPage',
								'ReservedEggs',
								'title'
							)}
						</h2>
						<div
							className={cx(
								(userReservedEggs.random.count > 0 ||
									userReservedEggs.epic.count > 0 ||
									userReservedEggs.legendary.count > 0) &&
									style.reservationWrapper
							)}
						>
							<ReserveEggBlock
								userReservedEggs={userReservedEggs}
								isPending={reservationPending.pending}
							/>
							{userTotalEggs > 0 && <MintEggBlock userReservedEggs={userTotalEggs} />}
						</div>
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

				{!isCurrentUserPage && (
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
				)}
			</ContentLayout>
		</ConstrainedBox>
	);
});
