import React from 'react';
import cx from 'classnames';
import { map } from 'lodash';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { RoadmapStage } from 'components/pages/main/MainPreSale/Roadmap/RoadmapStage/RoadmapStage';
import styles from 'components/pages/main/MainPreSale/Roadmap/Roadmap.module.scss';

import roadmapAvatarPng from 'static/images/MainPage/roadmap/roadmap-avatar.png';
import { langService } from 'services/LangService';
import { isMobileOrTabletWidth } from 'utils/responsive';

export enum TRoadMapType {
	DONE = 'DONE',
	CURRENT = 'CURRENT',
	SOON = 'SOON',
	ALREADY_DONE = 'ALREADY_DONE',
	IN_PROGRESS = 'IN_PROGRESS',
	LAST = 'LAST',
}

export interface IRoadmapStage {
	title: string;
	subtitle?: string;
	description?: string;
	status: TRoadMapType;
}

type TRoadmapStep = {
	title: string;
	subtitle: string;
	description: string;
	status: TRoadMapType;
};

const ROADMAP_STEPS_STATUSES = [
	TRoadMapType.SOON,
	TRoadMapType.ALREADY_DONE,
	TRoadMapType.IN_PROGRESS,
	TRoadMapType.IN_PROGRESS,
];

const steps = {
	1: {
		description:
			'NFTs have become our new reality. So let your identity express yourself in the virtual world. Novatar is here to become a bridge between Metas. ',
		subtitle: 'novatar project launch',
		title: '',
	},
	2: {
		description:
			'In the Meta reality your avatar can mature in seconds. Our Novatars now can transform from a baby to an adult by just one click. The technology is on the blockchain.',
		subtitle: 'aging technology on the blockchain',
		title: '',
	},
	3: {
		description:
			'25K Novatars - available for sale. Anyone can now get a digital identity for social and virtual life.',
		subtitle: 'private sale and public sale',
		title: '',
	},
	4: {
		description:
			'These Novatars will represent you in virtual life and will act as an entrance ticket to the organized events.',
		subtitle: 'novatar utility and further expansion',
		title: '',
	},
};

const ROADMAP: TRoadmapStep[] = map(steps, (step, index: string) => ({
	...step,
	status: ROADMAP_STEPS_STATUSES[parseInt(index) - 1],
}));

export const Roadmap: React.FC = () => {
	return (
		<section className={styles.section}>
			<ConstrainedBox>
				<div className={styles.header} id={'roadmap'}>
					<h1 className={cx(styles.title, 'headline-semi-large-font')}>
						{langService.getTranslationByPath(
							'preSale',
							'MainPage',
							'roadmap',
							'title'
						)}
					</h1>
				</div>
				<div className={styles.wrapper}>
					<div className={styles.content}>
						<div>
							{ROADMAP.map((stage, index) => (
								<RoadmapStage key={index} {...stage} />
							))}
						</div>
					</div>
					<div className={cx(styles.image, 'hidden-tablet')}>
						<img
							src={!isMobileOrTabletWidth() ? roadmapAvatarPng : ''}
							alt="Avatar"
							loading={'lazy'}
						/>
						<div className={styles.light} />
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
};
