import React from 'react';
import cx from 'classnames';

import { IRoadmapStage } from 'components/pages/main/MainNovacity/RoadmapNovacity/RoadmapNovacity';
import styles from './RoadmapStage.module.scss';
import Image from 'components/common/Image';

import roadmapImg from '../images/roadmapImg.png';
import roadmapImg2x from '../images/roadmapImg@2x.png';
import roadmapImgWebp from '../images/roadmapImg.webp';
import roadmapImgWebp2x from '../images/roadmapImg@2x.webp';
import { isMobileOrTabletWidth, isMobileWidth } from 'utils/responsive';
import { controller } from 'controllers/RootController';
import { browserType } from 'utils/browser';
import { EBrowser } from 'enum/browser';

export const RoadmapStage: React.FC<IRoadmapStage> = ({
	title,
	description,
	id,
}) => {
	const {openModal, setContent} = controller.home.modalTemplate;
	const isMozila = browserType() === EBrowser.Firefox;

	const content = (
		<div className={styles.phaseOuter} >
			<div className={cx(styles.phase, styles.phaseActive, !!isMozila && styles.mozilaFix)}>
				<div className={styles.number}>{id}</div>
				<div className={styles.content}>
					<h6 className={styles.title}>{title}</h6>
					<p className={styles.description}>{description}</p>
				</div>
			</div>
		</div>
	);

	const onOpenModal = () => {
		setContent(content);
		openModal();
	}

	return (
		<div className={styles.phaseOuter} >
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
			<div className={cx(styles.phase, !!isMozila && styles.mozilaFix)} onClick={() => isMobileWidth() && onOpenModal()}>
				<div className={styles.number}>{id}</div>
				<div className={styles.content}>
					<h6 className={styles.title}>{title}</h6>
					<p className={styles.description}>{description}</p>
				</div>
			</div>

		</div>
	);
};
