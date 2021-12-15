import React from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';

import { controller } from 'controllers/RootController';
import { ArenaSection } from 'components/pages/arena/ArenaSection/ArenaSection';
import { ArenaNoResults } from 'components/pages/arena/ArenaNoResults/ArenaNoResults';
import { DragonIcon } from 'components/common/icons/DragonIcon';
import { DragonSmartList } from 'components/lists/dragons/DragonSmartList';
import { Button } from 'components/common/buttons/Button/Button';
import { ERoute } from 'enum/route';
import { EDragonSmartListTheme } from 'enum/dragonList';
import { langService } from 'services/LangService';
import styles from 'components/pages/arena/ReadyFightDragons/ReadyFightDragons.module.scss';
import { EAsyncState } from 'enum/async';
import { Loader } from 'components/common/Loader/Loader';

export const ReadyFightDragons: React.FC = observer(() => {
	const { dragonListCommon } = controller.arena;

	return (
		<div id={'arena_ready_to_fight_dragons_wrapper'}>
			<ArenaSection
				title={langService.getTranslationByPath('pages', 'arena', 'readyToFight')}
				icon={<DragonIcon />}
				buttonLinkTo={ERoute.ArenaWaitingFighters}
				isShowButton={Boolean(dragonListCommon?.dragons.length)}
			>
				{dragonListCommon && dragonListCommon.state !== EAsyncState.PENDING ? (
					<React.Fragment>
						<DragonSmartList
							theme={EDragonSmartListTheme.MINI}
							listController={dragonListCommon}
							onCardActionClick={dragonListCommon.onActionClick}
							onCardClick={dragonListCommon.onPreviewDragonClick}
							dragonListWrapperClass={styles.dragonList}
							dragonListItemClass={styles.dragonListItem}
							dragonActionBadgeClassName={styles.dragonActionBadge}
							isFilterVisible={false}
							isLoadMoreVisible={false}
							isPaginationVisible={false}
							isCounterVisible={false}
							isSearchVisible={false}
							isSortVisible={false}
							isDragonIdShown={false}
							isShowDragonTypeLabel={false}
							isShowDragonBattleWins={true}
							noResultsComponent={
								<ArenaNoResults
									icon={<DragonIcon width={48} height={48} color="#c0c0c0" />}
									title={langService.getTranslationByPath(
										'pages',
										'arena',
										'noOpponents'
									)}
								/>
							}
						/>
						{dragonListCommon.getTotalPages() > 0 &&
							dragonListCommon.getTotalPages() !== dragonListCommon.params.page && (
								<div className={cx(styles.loadMore, 'show-mobile')}>
									<Button
										onClick={dragonListCommon.loadMore}
										fullWidth={true}
										elevation={false}
									>
										{langService.getTranslationByPath('common', 'loadMore')}
									</Button>
								</div>
							)}
					</React.Fragment>
				) : (
					<Loader />
				)}
			</ArenaSection>
		</div>
	);
});
