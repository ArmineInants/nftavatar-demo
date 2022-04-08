import React from 'react';
import cx from 'classnames';

import { IRoadmapStage } from 'components/pages/main/MainPreSale/Roadmap/Roadmap';
import styles from './RoadmapStage.module.scss';

export const RoadmapStage: React.FC<IRoadmapStage> = ({
	label,
	title,
	description,
	status,
	increased,
}) => (
	<div className={cx(styles.phase, styles[`phase${status}`])}>
		<div className={styles.label}>
			{label}
			<div className={styles.wrapperCheck}>
				<div className={`${styles.check} ${increased ? styles.big : ''}`} />
			</div>
		</div>
		<div className={styles.content}>
			<div className={styles.wrapperLine}>
				<div className={styles.line} />
			</div>
			<h6 className={styles.title}>{title}</h6>
			{description && <p className={styles.description}>{description}</p>}
		</div>
	</div>
);
