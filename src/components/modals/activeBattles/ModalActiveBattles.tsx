import React from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';
import { controller } from 'controllers/RootController';
import { Modal } from 'components/common/modal/Modal';
import { BattleItem } from 'components/pages/arena/Battles/BattleItem/BattleItem';
import { abbreviateNumber } from 'utils/numbers';
import { langService } from 'services/LangService';
import styles from 'components/modals/activeBattles/ModalActiveBattles.module.scss';

export const ModalActiveBattles: React.FC = observer(() => {
	const { currentBattles, isOpenedActiveBattlesModal, closeActiveBattlesModal } =
		controller.arena.battlesList;
	const { openBattleModal } = controller.battleRequests.battleModal;

	return (
		<Modal
			header={{
				type: 'custom',
				content: (
					<div className={styles.headerWrapper}>
						<div className={styles.header}>
							<h2
								className={cx(
									styles.headerTitle,
									'headline-micro-font',
									'accent-font-color'
								)}
							>
								{langService.getTranslationByPath(
									'pages',
									'arena',
									'activeBattles'
								)}
							</h2>
							<h4
								className={cx(
									'headline-micro-font',
									'moon-font-color',
									styles.headerCounter
								)}
							>
								{abbreviateNumber(currentBattles.length)}
							</h4>
						</div>
						<p className={cx('body-medium-font', 'moon-font-color', styles.subtitle)}>
							Choose a fight to watch the outcome
						</p>
					</div>
				),
			}}
			isSubmitEnabled={true}
			isOpened={isOpenedActiveBattlesModal}
			onCancel={closeActiveBattlesModal}
			maxWidth="650px"
			classNames={[styles.customModal]}
			isRemovedBottomPadding
		>
			<ul className={styles.battlesList}>
				{currentBattles.map((battle) => (
					<li className={styles.battlesListItem}>
						<BattleItem battle={battle} onViewClick={openBattleModal} />
					</li>
				))}
			</ul>
		</Modal>
	);
});
