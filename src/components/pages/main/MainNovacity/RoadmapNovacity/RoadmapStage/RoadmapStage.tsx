import React from 'react';

import { IRoadmapStage } from 'components/pages/main/MainNovacity/RoadmapNovacity/RoadmapNovacity';
import styles from './RoadmapStage.module.scss';

export const RoadmapStage: React.FC<IRoadmapStage> = ({
	title,
	description,
	id,
}) => (
	<div className={styles.phase}>
		<div className={styles.number}>{id}</div>
		<div className={styles.content}>
			<h6 className={styles.title}>{title}</h6>
			<p className={styles.description}>{description}</p>
		</div>
	</div>
);
