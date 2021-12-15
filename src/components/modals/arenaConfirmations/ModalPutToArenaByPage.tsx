import React from 'react';
import { observer } from 'mobx-react-lite';

import styles from 'components/modals/arenaConfirmations/ModalPutToArenaByPage.module.scss';

import { controller } from 'controllers/RootController';

import { Modal } from 'components/common/modal/Modal';

import { EDragonStatus } from 'enum/DragonStatus';

import { langService } from 'services/LangService';

export const ModalPutToArenaByPage: React.FC = observer(() => {
	const { dragonPage } = controller;

	if (!dragonPage) {
		return null;
	}

	const {
		isOpenedPutDragonToArenaModal,
		closeArenaModal,
		putToArena,
		withDrawFromArena,
		dragonId,
	} = dragonPage;

	const dragon = controller.getDragonFromStore(dragonId);

	if (!dragon) {
		return null;
	}

	const { status } = dragon;

	return (
		<Modal
			isOpened={isOpenedPutDragonToArenaModal}
			maxWidth="368px"
			header={{
				type: 'text',
				content: langService.getTranslationByPath('common', 'confirm'),
			}}
			submitLabel={
				status === EDragonStatus.None
					? langService.getTranslationByPath('common', 'goToArena')
					: langService.getTranslationByPath('common', 'takeOut')
			}
			onSubmit={status === EDragonStatus.None ? putToArena : withDrawFromArena}
			onCancel={closeArenaModal}
			isSubmitEnabled={true}
			showCancelButton
		>
			<div className={styles.contentWrapper}>
				<p className="body-medium-font moon-font-color">
					{status === EDragonStatus.None
						? langService.getTranslationByPath('dragon', 'arena', 'putDisclaimer')
						: langService.getTranslationByPath('dragon', 'arena', 'withdrawDisclaimer')}
				</p>
			</div>
		</Modal>
	);
});
