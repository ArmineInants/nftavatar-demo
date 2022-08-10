import React from 'react';
import cx from 'classnames';
import map from 'lodash/map';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { RoadmapStage } from 'components/pages/main/MainPreSale/Roadmap/RoadmapStage/RoadmapStage';
import Image from 'components/common/Image';
import styles from 'components/pages/main/MainPreSale/Roadmap/Roadmap.module.scss';

import roadmapAvatar from 'static/images/MainPage/roadmap/roadmap-avatar.png';
import roadmapAvatarWebp from 'static/images/MainPage/roadmap/roadmap-avatar.webp';
import { langService } from 'services/LangService';

export enum TRoadMapType {
	DONE = 'DONE',
	CURRENT = 'CURRENT',
	SOON = 'SOON',
	UPCOMING_DATE = 'UPCOMING DATE',
	ALREADY_DONE = 'ALREADY DONE',
	IN_PROGRESS = 'IN_PROGRESS',
	LAST = 'LAST',
}

export interface IRoadmapStage {
	title: string;
	label: string;
	description?: string;
	status: TRoadMapType;
}

type TRoadmapStep = {
	title: string;
	label: string;
	description: string;
	status: TRoadMapType;
};

const ROADMAP_STEPS_STATUSES = [
	TRoadMapType.DONE,
	TRoadMapType.IN_PROGRESS,
	TRoadMapType.SOON,
	TRoadMapType.SOON,
	TRoadMapType.SOON,
	TRoadMapType.SOON,
	TRoadMapType.SOON,
	TRoadMapType.SOON,
	TRoadMapType.SOON,
	TRoadMapType.SOON,
];

const steps = {
	1: {
		title: 'The Start',
		description: 'Novatars are set to revolutionize people’s experience with NFTs. They are here to be your unique Digital Identity and your Body in a Web 3.0 world.',
		date: '',
	},
	2: {
		title: 'Novatars Aging',
		description: 'Novatars are born as babies and are the first-ever NFT-avatars to age. Their aging is not random, and each baby is born with a set of genes, making them unique.',
		date: '',
	},
	3: {
		description: 'We are offering a unique digital identity to be used not only in Web 2.0 social media but in the emerging digital future. Novatars are diverse and inclusive - they are to represent your individuality freely.',
		title: 'Your Own NOVatar',
		date: '',
	},
	4: {
		description: 'WebScapes welcomes anyone who claimed their Novatar identity and is ready to become their new home.',
		title: 'The World Between Worlds',
		date: '',
	},
	5: {
		description: 'Novatars’ world is not only about individual freedom - it is about artistic one. NovatarCity will include a unique art space where talented artists exhibit their works.',
		title: 'Novatar Art Space',
		date: '',
	},
	6: {
		description: 'Novatars is the bridge between Web 2.0 and Web 3.0. It’s not only transformative in the way people use their NFTs. It is both aging and shifting to digital worlds.',
		title: 'Transformation',
		date: '',
	},
	7: {
		description: 'The NovatarCity was created as a utopian safe space for any digital identity. We are to develop this space further to achieve the genuine Web 3.0 experience.',
		title: 'Vision',
		date: '',
	},
	8: {
		description: 'NovatarCity is to become tangible and to be experienced - in other words, to be a real Metaverse.',
		title: 'Metaverse',
		date: '',
	},
	9: {
		title: 'The Ever-expanding City',
		description: 'NovatarCity will constantly be enhanced with new levels: digital art gallery, casino, lounge, and more. Some places will be exclusive for Novatar owners, and some adult ones like "Cabaret" will require to have an adult Novatar.',
		date: '',
	},
	10: {
		description:`Novatar owners will be able to purchase digital apartments in Novacity and furnish them as they wish. Apartments' prices will range according to a location in NovatarCity and interior design. The first 5000 apartments will be gifted to Novatar owners.`,
		title: 'Digital Real Estate',
		date: '',
	},
};

const ROADMAP: TRoadmapStep[] = map(steps, (step, index: string) => {
	const status = ROADMAP_STEPS_STATUSES[parseInt(index) - 1];
	let label: string = status;
	switch (status) {
		case TRoadMapType.CURRENT: {
			label = TRoadMapType.IN_PROGRESS;
			break;
		}
		case TRoadMapType.UPCOMING_DATE: {
			label = step.date;
			break;
		}
		case TRoadMapType.IN_PROGRESS: {
			label = 'in progress';
			break;
		}
		case TRoadMapType.SOON: {
			label = 'coming soon';
			break;
		}
		default:
			break;
	}

	return {
		...step,
		label,
		status,
	};
});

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
						<Image
							desktop={roadmapAvatar}
							desktopWebp={roadmapAvatarWebp}
							alt="Avatar"
						/>
						<div className={styles.light} />
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
};
