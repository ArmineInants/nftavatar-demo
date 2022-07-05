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
	increased?: boolean;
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
	TRoadMapType.DONE,
	TRoadMapType.DONE,
	TRoadMapType.DONE,
	TRoadMapType.IN_PROGRESS,
	TRoadMapType.SOON,
	TRoadMapType.SOON,
	TRoadMapType.SOON,
];

const steps = {
	1: {
		description:
			'Novatars is not a regular avatars collection: it’s a technologically advanced futuristic project with a limited collection of 25k baby avatars that can grow up on the blockchain and transform into adults.',
		title: 'NOVATAR PROJECT LAUNCH',
		date: '',
	},
	2: {
		description:
			'The project is imitating the real life-cycle of a human on the blockchain thus being not only the first but also the only project with an “aging technology” on the blockchain. Once the owner decides to age the baby acquires more genes while keeping the basic genes from the start. The Novatar owners have the chance to age their baby Novatar 30 days after the Reveal.',
		title: 'AGING TECHNOLOGY ON THE BLOCKCHAIN',
		date: '',
	},
	3: {
		description:
			'We have deployed the Smart Contracts of the project, so now everyone can see and validate the project’s development level and potential. The contracts have been verified by Etherscan. ',
		title: 'SMART CONTRACTS',
		date: '',
	},
	4: {
		description:
		  'Only 1 500 Novatars were available for the Wishlist Sales stage. Lucky owners got their Novatars and soon they will be able to use them as profile pic NFTs on Twitter and other social media platforms.',
		title: 'Wishlist',
		date: '',
	},
	5: {
		description:
			'After the Wishlist Sales of 1 500 Novatars, we started our Sales phases with gradually increasing price per Novatar (the last phase is a Dutch Auction). Secure your spot today with an affordable price to mint your Novatar later on with your preferred gas charge. ',
		title: 'Sales Phase',
		date: '',
		increased: true,
	},
	6: {
		description:
			'A Dutch Auction will be announced and organized on our official website for a limited number of Novatars. ',
		title: 'DUTCH AUCTION',
		date: '',
	},
	7: {
		description:
			'Twitter pioneered with Twitter Blue bringing hexagon-shaped NFT profile pictures. Reddit, Facebook, and Instagram didn’t wait long to make such announcements making NFT avatars a new trend. We’ve started working on Novatars before the social media giants created the hype about officially recognizing NFTs for avatars.',
		title: 'USING YOUR NOVATAR AS A PROFILE \nPIC NFT ON TWITTER ',
		date: '',
	},
	8: {
		description:
			'The Novatar has emerged as an NFT project focusing on human avatars which can serve as the new digital identity on social media and Metas. The development perspectives of the NFT sector and social media movement towards NFT inclusion into networking functionality headed by Twitter, once again prove the relevance of Novatars that emerge just in time to be showcased as verified NFT profile pictures on social networks.',
		title: 'NOVATAR FURTHER EXPANSION',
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
