import React, { useRef } from 'react';
import { observer } from 'mobx-react-lite';
import { controller } from 'controllers/RootController';
import { Modal } from 'components/common/modal/Modal';
import styles from 'components/modals/video/ModalVideo.module.scss';
import { mainVideoPath, timesVideoPath } from 'constants/static';

export const ModalVideo: React.FC = observer(() => {
	const { isOpenedVideoModal, closeVideoModal, videoType } = controller.home.video;
	const videoRef = useRef<HTMLVideoElement>(null);
	let videoSrc = mainVideoPath;
	if (videoType === 'times') {
		videoSrc = timesVideoPath;
	}
	console.log(videoSrc);

	return (
		<Modal
			maxWidth="1176px"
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
				<video ref={videoRef} muted preload="metadata" autoPlay>
					<source src={timesVideoPath + '#t=0.1'} type="video/mp4" />
				</video>
			</div>
		</Modal>
	);
});
