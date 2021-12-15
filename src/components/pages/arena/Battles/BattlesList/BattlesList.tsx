import React from 'react';
import cx from 'classnames';
import { animated, useTransition } from 'react-spring';
import { observer } from 'mobx-react-lite';

import { SwordIcon } from 'components/common/icons/SwordIcon';
import { Loader } from 'components/common/Loader/Loader';
import { ArenaNoResults } from 'components/pages/arena/ArenaNoResults/ArenaNoResults';
import { BattleItem } from 'components/pages/arena/Battles/BattleItem/BattleItem';
import { EAsyncState } from 'enum/async';
import { langService } from 'services/LangService';
import { Button } from 'components/common/buttons/Button/Button';
import { controller } from 'controllers/RootController';
import styles from 'components/pages/arena/Battles/BattlesList/BattlesList.module.scss';

interface BattlesListProps {
	isDisabledDesktopScroll?: boolean;
}

export const BattlesList: React.FC<BattlesListProps> = observer(({ isDisabledDesktopScroll }) => {
	const { currentBattles, state, openActiveBattlesModal } = controller.arena.battlesList;
	const { openBattleModal } = controller.battleRequests.battleModal;

	const height = 112;
	const width = 336;

	const transitions = useTransition(
		currentBattles.slice(0, 10).map((battle, index) => ({ ...battle, y: height * index })),
		{
			keys: (battle) => battle.fightId,
			from: { position: 'absolute', top: 0, left: 0, opacity: 0 },
			enter: ({ y }) => ({ y, opacity: 1 }),
			update: ({ y }) => ({ y }),
		}
	);

	const transitionsMobile = useTransition(
		currentBattles.slice(0, 10).map((battle, index) => ({ ...battle, x: width * index })),
		{
			keys: (battle) => battle.fightId,
			from: { position: 'absolute', top: 0, left: 0, opacity: 0 },
			enter: ({ x }) => ({ x, opacity: 1 }),
			update: ({ x }) => ({ x }),
		}
	);

	const renderDesktopList = (children: React.ReactChild) => {
		return isDisabledDesktopScroll ? (
			children
		) : (
			<div className={cx(styles.scrollWrapper, 'hidden-mobile')}>{children}</div>
		);
	};

	return state === EAsyncState.PENDING && currentBattles.length === 0 ? (
		<div className={styles.loaderWrapper}>
			<Loader />
		</div>
	) : state === EAsyncState.ERROR || currentBattles.length === 0 ? (
		<ArenaNoResults
			wrapperClass={styles.noResults}
			icon={<SwordIcon width={48} height={48} color="#c0c0c0" />}
			title={langService.getTranslationByPath('pages', 'arena', 'noActiveBattles')}
			subtitle={langService.getTranslationByPath('pages', 'arena', 'firstStartFight')}
		/>
	) : (
		<React.Fragment>
			{renderDesktopList(
				<ul className={cx(styles.battlesList, 'hidden-mobile')}>
					{transitions((animation, battle, _, index) => {
						const isShowButton = !isDisabledDesktopScroll && index === 9;

						return (
							<animated.li
								className={cx(
									styles.battlesListItem,
									isShowButton && styles.removeMargin
								)}
								key={battle.fightId}
								style={animation as any}
							>
								<BattleItem battle={battle} onViewClick={openBattleModal} />
								{isShowButton && (
									<Button
										classNames={[styles.viewMoreButton]}
										onClick={openActiveBattlesModal}
										elevation={false}
										fullWidth
									>
										{langService.getTranslationByPath('common', 'viewMore')}
									</Button>
								)}
							</animated.li>
						);
					})}
				</ul>
			)}
			<ul className={cx(styles.battlesListMobile, 'show-mobile')}>
				{transitionsMobile((animation, battle) => (
					<animated.li
						className={styles.battlesListMobileItem}
						key={battle.fightId}
						style={animation as any}
					>
						<BattleItem battle={battle} onViewClick={openBattleModal} />
					</animated.li>
				))}
			</ul>
		</React.Fragment>
	);
});
