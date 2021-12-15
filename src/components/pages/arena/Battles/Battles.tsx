import React from 'react';
import { observer } from 'mobx-react-lite';

import { controller } from 'controllers/RootController';
import { SwordIcon } from 'components/common/icons/SwordIcon';
import { ArenaSection } from 'components/pages/arena/ArenaSection/ArenaSection';
import { SwitchButton } from 'components/common/buttons/SwitchButton/SwitchButton';
import { BattlesList } from 'components/pages/arena/Battles/BattlesList/BattlesList';
import { RequestsList } from 'components/pages/arena/Battles/RequestsList/RequestsList';
import { langService } from 'services/LangService';
import { abbreviateNumber } from 'utils/numbers';
import styles from 'components/pages/arena/Battles/Battles.module.scss';

export const Battles: React.FC = observer(() => {
	const { isRegistered } = controller.currentUser;
	const { battlesList, currentTab, switchTab } = controller.arena;
	const { requestsList } = controller.battleRequests;

	const isUserRegistered = isRegistered();

	return (
		<div id={'arena_active_battles_container'}>
			<ArenaSection
				header={
					<div className={styles.header}>
						<div className={styles.switchButton}>
							<SwitchButton
								onClick={() => {
									switchTab('battles');
								}}
								switchType="battles"
								switchCondition={currentTab}
								icon={<SwordIcon color="#97979B" />}
								counter={abbreviateNumber(battlesList.currentBattles.length)}
								title={langService.getTranslationByPath(
									'pages',
									'arena',
									'activeBattles'
								)}
							/>
						</div>
						<div className={styles.switchButton}>
							<SwitchButton
								onClick={() => {
									isUserRegistered
										? switchTab('requests')
										: controller.gameStartHandler();
								}}
								switchType="requests"
								switchCondition={currentTab}
								icon={<SwordIcon color="#97979B" />}
								counter={
									isUserRegistered ? abbreviateNumber(requestsList.length) : 0
								}
								title={langService.getTranslationByPath(
									'pages',
									'arena',
									'battleRequests'
								)}
							/>
						</div>
					</div>
				}
				contentClassName={styles.battlesContent}
			>
				{currentTab === 'battles' && <BattlesList />}
				{currentTab === 'requests' && <RequestsList />}
			</ArenaSection>
		</div>
	);
});
