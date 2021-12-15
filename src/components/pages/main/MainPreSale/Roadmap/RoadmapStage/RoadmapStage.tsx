import React from 'react';
import cx from 'classnames';

import { IRoadmapStage } from 'components/pages/main/MainPreSale/Roadmap/Roadmap';
import styles from 'components/pages/main/MainPreSale/Roadmap/RoadmapStage/RoadmapStage.module.scss';

// import { langService } from 'services/LangService';

// const getRoadmapStatusText = (status: TRoadMapType) => {
// 	switch (status) {
// 		case TRoadMapType.DONE:
// 			return langService.getTranslationByPath(
// 				'preSale',
// 				'MainPage',
// 				'roadmap',
// 				'status',
// 				'done'
// 			);
// 		case TRoadMapType.CURRENT:
// 			return langService.getTranslationByPath(
// 				'preSale',
// 				'MainPage',
// 				'roadmap',
// 				'status',
// 				'current'
// 			);
// 		case TRoadMapType.SOON:
// 			return langService.getTranslationByPath(
// 				'preSale',
// 				'MainPage',
// 				'roadmap',
// 				'status',
// 				'soon'
// 			);
// 		case TRoadMapType.ALREADY_DONE:
// 			return langService.getTranslationByPath(
// 				'preSale',
// 				'MainPage',
// 				'roadmap',
// 				'status',
// 				'alreadyDone'
// 			);
// 		case TRoadMapType.IN_PROGRESS:
// 			return langService.getTranslationByPath(
// 				'preSale',
// 				'MainPage',
// 				'roadmap',
// 				'status',
// 				'inProgress'
// 			);
// 	}

// 	return '';
// };

export const RoadmapStage: React.FC<IRoadmapStage> = ({ title, subtitle, description, status }) => {
	return (
		<div className={cx(styles.phase, styles[`phase${status}`])}>
			<div className={styles.status}>
				<div className={styles.check} />
				<div className={styles.line} />
			</div>
			<div className={styles.content}>
				{/* {status !== TRoadMapType.LAST ? (
					<div className={cx(styles[`statusWrapper`], styles[`statusWrapper${status}`])}>
						<span>
							<span className={styles['statusTextWrapper']}>
								{getRoadmapStatusText(status)}
							</span>
						</span>
					</div>
				) : null} */}
				{/* <h4 className={cx(styles.title, 'headline-micro-font', 'sky-font-color')}>
					{title}
				</h4> */}
				{subtitle && (
					<h6
						className={cx(
							styles.subtitle,
							'headline-semi-micro-font',
							'sky-font-color'
						)}
					>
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
