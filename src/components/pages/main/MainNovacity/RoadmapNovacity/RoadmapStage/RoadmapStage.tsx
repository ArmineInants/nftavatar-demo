import React from 'react';
import cn from 'classnames';

import styles from './RoadmapStage.module.scss';

export interface IRoadmapStage {
	title: string;
	description?: string;
	active?: true,
	icon?: string,
}

export const RoadmapStage: React.FC<IRoadmapStage & { number: number }> = ({
  icon,
	title,
	description,
	number,
	active,
}) => (
	<div className={cn(styles.roadmapStage, active && styles.active)} >
		<div className={styles.number}>
			{number}
		</div>
		<div className={styles.contentWrapper}>
			<div className={styles.content}>
				<h6 className={styles.title}>
					{
						icon && (
							<img
								src={icon}
								alt=""
								className={styles.icon}
							/>
						)
					}
					{title}
				</h6>
				{
					description && (
						<div className={styles.description}>
							{description}
						</div>
					)
				}
			</div>
		</div>
	</div>
);
