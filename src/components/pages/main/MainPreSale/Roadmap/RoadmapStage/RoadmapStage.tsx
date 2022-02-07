import React from 'react';
import cx from 'classnames';

import { IRoadmapStage } from 'components/pages/main/MainPreSale/Roadmap/Roadmap';
import styles from 'components/pages/main/MainPreSale/Roadmap/RoadmapStage/RoadmapStage.module.scss';

export const RoadmapStage: React.FC<IRoadmapStage> = ({ title, subtitle, description, status }) => {
	return (
		<div className={cx(styles.phase, styles[`phase${status}`])}>
			<div className={styles.status}>
				<div className={styles.check} />
				<div className={styles.line} />
			</div>
			<div className={styles.content}>
				{subtitle && (
					<h6 className={cx(styles.subtitle, 'headline-micro-font', 'sky-font-color')}>
						{subtitle}
					</h6>
				)}
				{description && (
					<p className={cx(styles.description, 'body-font-16')}>{description}</p>
				)}
			</div>
		</div>
	);
};
