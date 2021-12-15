import React from 'react';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { ReactComponent as PlayIcon } from 'static/icons/PlayVideoIcon.svg';
import { controller } from 'controllers/RootController';
import styles from 'components/pages/main/MainCommon/VideoSection/VideoSection.module.scss';
import videoPlaceholderImg from 'static/images/MainPage/video/video-placeholder.png';
import { WrapperPlaceholder } from 'components/utils/WrapperPlaceholder/WrapperPlaceholder';

export const VideoSection: React.FC = () => {
	const { openVideoModal } = controller.home.video;

	return (
		<div className={styles['video']} id={'parallax-home-video'}>
			<ConstrainedBox>
				<div className={styles['video-wrapper']}>
					<div className={styles['video__content']}>
						<button className={styles['video__content-play']} onClick={openVideoModal}>
							<PlayIcon />
						</button>
						<WrapperPlaceholder
							defaultValues={{ minWidth: 817, minHeight: 400 }}
							breakpoints={[
								{
									breakpoint: 900,
									minWidth: '100%',
									minHeight: 280,
								},
								{
									breakpoint: 500,
									minWidth: '100%',
									minHeight: 220,
								},
								{
									breakpoint: 380,
									minWidth: '100%',
									minHeight: 200,
								},
							]}
						>
							<img
								className={styles['video__content-image']}
								src={videoPlaceholderImg}
								alt="About us video"
							/>
						</WrapperPlaceholder>
					</div>
				</div>
			</ConstrainedBox>
			<div className={styles['video__fog']} />
		</div>
	);
};
