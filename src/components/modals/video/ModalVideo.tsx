import React, { useRef } from 'react';
import { observer } from 'mobx-react-lite';
import { controller } from 'controllers/RootController';
import { Modal } from 'components/common/modal/Modal';
import styles from 'components/modals/video/ModalVideo.module.scss';
import { mainVideoPath } from 'constants/static';

export const ModalVideo: React.FC = observer(() => {
	const { isOpenedVideoModal, closeVideoModal } = controller.home.video;
	const videoRef = useRef<HTMLVideoElement>(null);

	return (
		<Modal
			maxWidth="960px"
			header={{
				type: 'custom',
				content: <></>,
			}}
			onCancel={() => {
				videoRef.current?.pause();
				closeVideoModal();
			}}
			isOpened={isOpenedVideoModal}
			showCancelButton={false}
			classNames={[styles['modalBox']]}
			frameless
		>
			<div className={styles['video']}>
				<video ref={videoRef} controls preload="metadata">
					<source src={mainVideoPath + '#t=0.1'} type="video/mp4" />
				</video>
			</div>
		</Modal>
	);
});
