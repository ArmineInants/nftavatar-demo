import React from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';

import { controller } from 'controllers/RootController';
import { Modal } from 'components/common/modal/Modal';
import { RequestItem } from 'components/pages/arena/Battles/RequestItem/RequestItem';
import { abbreviateNumber } from 'utils/numbers';
import { langService } from 'services/LangService';
import styles from 'components/modals/battleRequests/ModalBattleRequests.module.scss';

export const ModalBattleRequests: React.FC = observer(() => {
	const { requestsList, acceptBattleInvite, rejectBattleInvite } = controller.battleRequests;
	const { isOpenedActiveRequestsModal, closeActiveRequestsModal } = controller.arena;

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
									'battleRequests'
								)}
							</h2>
							<h4
								className={cx(
									'headline-micro-font',
									'moon-font-color',
									styles.headerCounter
								)}
							>
								{abbreviateNumber(requestsList.length)}
							</h4>
						</div>
						<p className={cx('body-medium-font', 'moon-font-color', styles.subtitle)}>
							Choose a fight to watch the outcome
						</p>
					</div>
				),
			}}
			isSubmitEnabled={true}
			isOpened={isOpenedActiveRequestsModal}
			onCancel={closeActiveRequestsModal}
			maxWidth="650px"
			classNames={[styles.customModal]}
			isRemovedBottomPadding
		>
			<ul className={styles.requestsList}>
				{requestsList.map((request) => (
					<li key={request.entity.fightId} className={styles.requestsListItem}>
						<RequestItem
							request={request.entity}
							timer={request.timer}
							onView={(fightId) => console.info(fightId)}
							onAccept={acceptBattleInvite}
							onReject={rejectBattleInvite}
						/>
					</li>
				))}
			</ul>
		</Modal>
	);
});
