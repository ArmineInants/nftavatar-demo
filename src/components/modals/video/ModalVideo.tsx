import React, { useRef, useState } from 'react';
import { observer } from 'mobx-react-lite';
import { controller } from 'controllers/RootController';
import { Modal } from 'components/common/modal/Modal';
import { isMobileWidth } from 'utils/responsive';
import styles from 'components/modals/video/ModalVideo.module.scss';
import { timesVideoPath, timesMobileVideoPath } from 'constants/static';

export const ModalVideo: React.FC = observer(() => {
	const { isOpenedVideoModal, closeVideoModal } = controller.home.video;
	const videoRef = useRef<HTMLVideoElement>(null);
	const [modalWidth, setModalWidth] = useState<number>(1176);

	const setWidth = (e: any) => {
		setModalWidth(e.target.offsetWidth);
	};

	return (
		<Modal
			maxWidth={`${modalWidth}px`}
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
				<video
					ref={videoRef}
					muted
					preload="metadata"
					autoPlay
					onLoad={setWidth}
					loop
					playsInline
				>
					<source src={(isMobileWidth() ? timesMobileVideoPath : timesVideoPath) + '#t=0.1'} type="video/mp4" />
				</video>
			</div>
		</Modal>
	);
});
