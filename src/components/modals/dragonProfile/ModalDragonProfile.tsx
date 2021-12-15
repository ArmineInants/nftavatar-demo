import React from 'react';
import { observer } from 'mobx-react-lite';

import { Modal } from 'components/common/modal/Modal';
import { DragonCard } from 'components/pages/dragon/DragonCard/DragonCard';
import { controller } from 'controllers/RootController';
import { DragonName } from 'components/pages/dragon/DragonName/DragonName';
import { DragonBio } from 'components/pages/dragon/DragonBio/DragonBio';
import { DragonAttributes } from 'components/pages/dragon/DragonAttributes/DragonAttributes';
import { Button } from 'components/common/buttons/Button/Button';
import styles from 'components/modals/dragonProfile/ModalDragonProfile.module.scss';
import { langService } from 'services/LangService';
import { ReactComponent as WarningIcon } from 'static/icons/WarningIcon.svg';
import { SwitchButton } from 'components/common/buttons/SwitchButton/SwitchButton';
import { abbreviateNumber } from 'utils/numbers';
import { SwordIcon } from 'components/common/icons/SwordIcon';
import { DragonIcon } from 'components/common/icons/DragonIcon';
import { RequestItem } from 'components/pages/arena/Battles/RequestItem/RequestItem';
import { ArenaNoResults } from 'components/pages/arena/ArenaNoResults/ArenaNoResults';

export const ModalDragonProfile: React.FC = observer(() => {
	const { dragonPage, currentUser: user } = controller;

	if (!dragonPage) {
		return null;
	}

	const { dragonId } = dragonPage;

	const dragon = controller.getDragonFromStore(dragonId);

	if (!dragon) {
		return null;
	}

	const { rejectBattleInvite, acceptBattleInvite } = controller.battleRequests;

	const isMyDragon = dragon.owner?.id === user.walletId;

	return (
		<Modal
			header={{
				type: 'text',
				content: dragon.name || '',
			}}
			isSubmitEnabled={true}
			isOpened={dragonPage.isOpenedPreviewDragonModal}
			onCancel={dragonPage.closePreviewModal}
			maxWidth="560px"
			footer={
				dragonPage.currentTab !== 'requests' && (
					<div className={styles.modalFooter}>
						<div className={styles.modalFooterProfileBtn}>
							<a href={`/dragon/${dragon.id}`} target="_blank" rel="noreferrer">
								<Button elevation={false} fullHeight fullWidth>
									{langService.getTranslationByPath('common', 'fullProfile')}
								</Button>
							</a>
						</div>
						<button
							className={styles.modalFooterActionBtn}
							onClick={dragon.selectArenaDragon}
						>
							<span className={styles.text}>
								{isMyDragon
									? langService.getTranslationByPath('common', 'select')
									: langService.getTranslationByPath('common', 'makeOffer')}
							</span>
						</button>
					</div>
				)
			}
			isRemovedBottomPadding={
				!(
					dragonPage.currentTab === 'requests' &&
					dragonPage.requests &&
					dragonPage.requests.length === 0
				)
			}
		>
			{isMyDragon && (
				<div className={styles.tabs}>
					<div className={styles.switchButton}>
						<SwitchButton
							onClick={() => {
								dragonPage.switchTab('info');
							}}
							switchType="info"
							switchCondition={dragonPage.currentTab}
							icon={<DragonIcon color="#97979B" />}
							title={langService.getTranslationByPath('common', 'dragonInfo')}
						/>
					</div>
					<div className={styles.switchButton}>
						<SwitchButton
							onClick={() => {
								dragonPage.switchTab('requests');
							}}
							switchType="requests"
							switchCondition={dragonPage.currentTab}
							icon={<SwordIcon color="#97979B" />}
							counter={abbreviateNumber(dragonPage.requests?.length || 0)}
							counterClassName={styles.switchButtonCounter}
							title={langService.getTranslationByPath(
								'pages',
								'arena',
								'battleRequests'
							)}
						/>
					</div>
				</div>
			)}
			{dragonPage.currentTab === 'info' && (
				<React.Fragment>
					<div className={styles.dragonCard}>
						<DragonCard
							genesCount={dragon.genesCount}
							name={dragon.name}
							battleWinsAmount={dragon.battleWinsAmount}
							image={dragon.image}
							type={dragon.type}
							status={dragon.status}
							totalBreed={dragon.totalBreed}
							totalEarned={dragon.totalEarned}
						/>
					</div>
					<div className={styles.dragonInfo}>
						<div className={styles.dragonInfoName}>
							<DragonName
								name={dragon.name}
								id={dragon.id}
								setLike={dragon.setLike}
								likes={dragon.likes}
								isLiked={dragon.isLiked}
								canUserManageDragon={false}
								dragonNameClass="headline-small-font"
							/>
						</div>
						<div className={styles.dragonInfoBio}>
							<DragonBio
								biography={dragon.biography}
								birthDate={dragon.birthDate}
								owner={dragon.owner}
								canUserManageDragon={false}
							/>
						</div>
						<DragonAttributes genome={dragon.genome} />
						{isMyDragon && (
							<div className={styles.removeFromArenaButton}>
								<Button
									icon={{
										component: <WarningIcon fill={'#FA6900'} />,
										gap: 5,
										side: 'left',
									}}
									onClick={() => {
										dragonPage.closePreviewModal();
										controller.router.changePage(`/arena/dragon/${dragon.id}`);
									}}
									elevation={false}
									fullHeight
									fullWidth
								>
									{langService.getTranslationByPath(
										'modal',
										'dragonProfile',
										'removeFromArenaButton'
									)}
								</Button>
							</div>
						)}
					</div>
				</React.Fragment>
			)}
			{dragonPage.currentTab === 'requests' &&
				(dragonPage.requests && dragonPage.requests.length > 0 ? (
					<ul className={styles.requestsList}>
						{dragonPage.requests.map((request) => (
							<li key={request.entity.fightId} className={styles.requestsListItem}>
								<RequestItem
									request={request.entity}
									timer={request.timer}
									onReject={rejectBattleInvite}
									onAccept={acceptBattleInvite}
									isOnlyAttacker
								/>
							</li>
						))}
					</ul>
				) : (
					<ArenaNoResults
						icon={<SwordIcon width={48} height={48} color="#c0c0c0" />}
						title={langService.getTranslationByPath(
							'pages',
							'arena',
							'noActiveRequests'
						)}
						subtitle={langService.getTranslationByPath(
							'pages',
							'arena',
							'firstStartFight'
						)}
					/>
				))}
		</Modal>
	);
});
