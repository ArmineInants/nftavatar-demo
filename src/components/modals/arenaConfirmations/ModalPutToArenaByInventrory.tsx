import React from 'react';
import { observer } from 'mobx-react-lite';
import { controller } from 'controllers/RootController';
import { Modal } from 'components/common/modal/Modal';
import { langService } from 'services/LangService';

export const ModalPutToArenaByInventrory: React.FC = observer(() => {
	const { isOpenedPutToArenaModal, closePutToArenaModal, putDragonToArena } = controller.arena;

	return (
		<Modal
			isOpened={isOpenedPutToArenaModal}
			showCancelButton
			showExitIcon={false}
			submitLabel={langService.getTranslationByPath('common', 'yes')}
			onSubmit={() => putDragonToArena()}
			isSubmitEnabled={true}
			onCancel={() => closePutToArenaModal()}
			header={{
				type: 'text',
				content: langService.getTranslationByPath('dragon', 'arena', 'putConfirm'),
			}}
			maxWidth={'464px'}
		/>
	);
});
