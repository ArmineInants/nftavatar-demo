import React from 'react';
import { observer } from 'mobx-react-lite';

import { controller } from 'controllers/RootController';
import { ArenaSection } from 'components/pages/arena/ArenaSection/ArenaSection';
import { ArenaNoResults } from 'components/pages/arena/ArenaNoResults/ArenaNoResults';
import { DragonIcon } from 'components/common/icons/DragonIcon';
import { DragonSmartList } from 'components/lists/dragons/DragonSmartList';
import { AddArenaDragonCard } from 'components/pages/arena/UserDragons/AddArenaDragonCard/AddArenaDragonCard';
import { EDragonSmartListTheme } from 'enum/dragonList';
import { langService } from 'services/LangService';
import styles from 'components/pages/arena/UserDragons/UserDragons.module.scss';
import { Loader } from 'components/common/Loader/Loader';
import { EAsyncState } from 'enum/async';

export const UserDragons: React.FC = observer(() => {
	const { dragonListUser, showNoArenaDragonsByUser, showAllDragonsOnArenaByUser } =
		controller.arena;
	const { isRegistered } = controller.currentUser;
	const { gameStartHandler } = controller;

	const userIsRegistered = isRegistered();

	return (
		<div id={'arena_user_dragons_wrapper'}>
			<ArenaSection
				title={langService.getTranslationByPath('pages', 'arena', 'myDragons')}
				icon={<DragonIcon />}
				onButtonClick={showAllDragonsOnArenaByUser}
				contentClassName={styles.userDragons}
				isHeaderVisible={Boolean(dragonListUser?.dragons.length) && userIsRegistered}
				isShowButton={Boolean(dragonListUser?.dragons.length) && userIsRegistered}
			>
				{userIsRegistered ? (
					dragonListUser && dragonListUser.state !== EAsyncState.PENDING ? (
						<DragonSmartList
							theme={EDragonSmartListTheme.MICRO}
							listController={dragonListUser}
							onCardClick={dragonListUser.onPreviewDragonClick}
							isFilterVisible={false}
							isLoadMoreVisible={false}
							isPaginationVisible={false}
							isSearchVisible={false}
							isSortVisible={false}
							isGoalVisible={false}
							isCounterVisible={false}
							isDragonIdShown={false}
							isShowDragonTypeLabel={false}
							isShowDragonRequestsCount={true}
							noResultsComponent={
								<ArenaNoResults
									icon={<DragonIcon width={48} height={48} color="#c0c0c0" />}
									title={langService.getTranslationByPath('common', 'noDragons')}
									subtitle={langService.getTranslationByPath(
										'pages',
										'arena',
										'addFirstDragon'
									)}
									button={{
										text: langService.getTranslationByPath(
											'common',
											'addDragons'
										),
										onClick: showNoArenaDragonsByUser,
									}}
								/>
							}
						>
							{dragonListUser.dragons.length > 0 && (
								<AddArenaDragonCard onAddClick={showNoArenaDragonsByUser} />
							)}
						</DragonSmartList>
					) : (
						<Loader />
					)
				) : (
					<ArenaNoResults
						icon={<DragonIcon width={48} height={48} color="#c0c0c0" />}
						title={langService.getTranslationByPath('common', 'noDragons')}
						subtitle={langService.getTranslationByPath(
							'pages',
							'arena',
							'addFirstDragon'
						)}
						button={{
							text: langService.getTranslationByPath('common', 'addDragons'),
							onClick: gameStartHandler,
						}}
					/>
				)}
			</ArenaSection>
		</div>
	);
});
