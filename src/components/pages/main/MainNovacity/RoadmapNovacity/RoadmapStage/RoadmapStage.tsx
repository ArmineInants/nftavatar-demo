import React from 'react';
import cx from 'classnames';

import { IRoadmapStage } from 'components/pages/main/MainNovacity/RoadmapNovacity/RoadmapNovacity';
import styles from './RoadmapStage.module.scss';
import Image from 'components/common/Image';

import roadmapImg from '../images/roadmapImg.png';
import roadmapImg2x from '../images/roadmapImg@2x.png';
import roadmapImgWebp from '../images/roadmapImg.webp';
import roadmapImgWebp2x from '../images/roadmapImg@2x.webp';
import { isMobileOrTabletWidth } from 'utils/responsive';

export const RoadmapStage: React.FC<IRoadmapStage> = ({
	title,
	description,
	id,
}) => (
	<div className={styles.phase}>
		{id === 1 && !isMobileOrTabletWidth() &&
			<Image
				alt=""
				desktop={roadmapImg}
				desktop2x={roadmapImg2x}
				desktopWebp={roadmapImgWebp}
				desktopWebp2x={roadmapImgWebp2x}
				className={cx(styles.image, 'hidden-tablet')}
			/>
		}
		<div className={styles.number}>{id}</div>
		<div className={styles.content}>
			<h6 className={styles.title}>{title}</h6>
			<p className={styles.description}>{description}</p>
		</div>
	</div>
);
