import React from 'react';
import { observer } from 'mobx-react-lite';
import { controller } from 'controllers/RootController';
import { Modal } from 'components/common/modal/Modal';
import styles from 'components/modals/video/ModalGallery.module.scss';

export const ModalGallery: React.FC = observer(() => {
	const { isOpenedGalleryModal, closeGalleryModal } = controller.home.gallery;
	// const videoRef = useRef(null);

	return (
		<Modal
			maxWidth="960px"
			header={{
				type: 'custom',
				content: <></>,
			}}
			onCancel={() => {
				closeGalleryModal();
			}}
			isOpened={isOpenedGalleryModal}
			showCancelButton={false}
			classNames={[styles['modalBox']]}
			frameless
		>
			<div className={styles['video']}>
				images
			</div>
		</Modal>
	);
});
