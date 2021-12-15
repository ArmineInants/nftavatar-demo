import React from 'react';
import cx from 'classnames';
import { animated, useTransition } from 'react-spring';
import { observer } from 'mobx-react-lite';

import { SwordIcon } from 'components/common/icons/SwordIcon';
import { ArenaNoResults } from 'components/pages/arena/ArenaNoResults/ArenaNoResults';
import { Button } from 'components/common/buttons/Button/Button';
import { langService } from 'services/LangService';
import { RequestItem } from 'components/pages/arena/Battles/RequestItem/RequestItem';
import { controller } from 'controllers/RootController';
import styles from 'components/pages/arena/Battles/RequestsList/RequestsList.module.scss';

export const RequestsList: React.FC = observer(() => {
	const { requestsList, acceptBattleInvite, rejectBattleInvite } = controller.battleRequests;
	const { openActiveRequestsModal } = controller.arena;

	const height = 172;
	const width = 336;

	const transitions = useTransition(
		requestsList.slice(0, 10).map((request, index) => ({
			...request,
			y: height * index,
		})),
		{
			keys: (request) => request.entity.fightId,
			from: { position: 'absolute', top: 0, left: 0, opacity: 0 },
			enter: ({ y }) => ({ y, opacity: 1 }),
			update: ({ y }) => ({ y }),
		}
	);

	const transitionsMobile = useTransition(
		requestsList.slice(0, 10).map((request, index) => ({ ...request, x: width * index })),
		{
			keys: (request) => request.entity.fightId,
			from: { position: 'absolute', top: 0, left: 0, opacity: 0 },
			enter: ({ x }) => ({ x, opacity: 1 }),
			update: ({ x }) => ({ x }),
		}
	);

	return requestsList.length === 0 ? (
		<ArenaNoResults
			wrapperClass={styles.noResults}
			icon={<SwordIcon width={48} height={48} color="#c0c0c0" />}
			title={langService.getTranslationByPath('pages', 'arena', 'noActiveRequests')}
			subtitle={langService.getTranslationByPath('pages', 'arena', 'firstStartFight')}
		/>
	) : (
		<React.Fragment>
			<div className={cx(styles.scrollWrapper, 'hidden-mobile')}>
				<ul className={cx(styles.requestsList, 'hidden-mobile')}>
					{transitions((animation, request, _, index) => {
						const isShowButton = index === 9;

						return (
							<animated.li
								className={cx(
									styles.requestsListItem,
									isShowButton && styles.removeMargin
								)}
								key={request.entity.fightId}
								style={animation as any}
							>
								<RequestItem
									request={request.entity}
									timer={request.timer}
									onView={(fightId) => console.info(fightId)}
									onReject={rejectBattleInvite}
									onAccept={acceptBattleInvite}
								/>
								{isShowButton && (
									<Button
										classNames={[styles.viewMoreButton]}
										onClick={openActiveRequestsModal}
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
			</div>
			<ul className={cx(styles.requestsListMobile, 'show-mobile')}>
				{transitionsMobile((animation, request) => (
					<animated.li
						className={styles.requestsListMobileItem}
						key={request.entity.fightId}
						style={animation as any}
					>
						<RequestItem
							request={request.entity}
							timer={request.timer}
							onView={(fightId) => console.info(fightId)}
							onReject={rejectBattleInvite}
							onAccept={acceptBattleInvite}
						/>
					</animated.li>
				))}
			</ul>
		</React.Fragment>
	);
});
