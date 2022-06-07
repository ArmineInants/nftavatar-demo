import React from 'react';

import { Modal } from 'components/common/modal/Modal';
import { controller } from 'controllers/RootController';
import { observer } from 'mobx-react-lite';

export const ModalTemplate: React.FC = observer(() => {
	const {isOpenedModal, closeModal, content} = controller.home.modalTemplate;
	return (
		<Modal
			header={{
				type: 'custom',
				content: <></>,
			}}
			onCancel={closeModal}
			isOpened={isOpenedModal}
			showCancelButton={false}
			frameless
		>
			{content}
		</Modal>
	);
});
