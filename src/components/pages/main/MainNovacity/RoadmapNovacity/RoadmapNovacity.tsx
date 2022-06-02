import React from 'react';
import cx from 'classnames';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { RoadmapStage } from 'components/pages/main/MainNovacity/RoadmapNovacity/RoadmapStage/RoadmapStage';
import styles from 'components/pages/main/MainNovacity/RoadmapNovacity/RoadmapNovacity.module.scss';

import { langService } from 'services/LangService';
import lighteningIcon from './images/lightening.svg';
import Image from 'components/common/Image';

import roadmapImg from './images/roadmapImg.png';
import roadmapImg2x from './images/roadmapImg@2x.png';
import roadmapImgWebp from './images/roadmapImg.webp';
import roadmapImgWebp2x from './images/roadmapImg@2x.webp';

export interface IRoadmapStage {
	title: string;
	description?: string;
	id: number;
}


const steps = {
	1: {
		description:
			'Novatars are set to revolutionize people’s experience with NFTs. They are here to be your unique Digital Identity and your Body in a Web 3.0 world.',
		title: 'The Start',
		id: 1,
	},
	2: {
		description: 'Novatars are born as babies and are the first-ever NFT-avatars to age. Their aging is not random, and each baby is born with a set of genes, making them unique.',
		title: 'Novatars Aging',
		id: 2,
	},
	3: {
		description: ' We are offering a unique digital identity to be used not only in Web 2.0 social media but in the emerging digital future. Novatars are diverse and inclusive - they are to represent your individuality freely.',
		title: 'Your Own NOVatar',
		id: 3,
	},
	4: {
		description: 'WebScapes welcomes anyone who claimed their Novatar identity and is ready to become their new home.',
		title: 'The World Between Worlds',
		id: 4,
	},
	5: {
		description: 'Novatars’ world is not only about individual freedom - it is about artistic one. NovaCity will include a unique art space where talented artists exhibit their works.',
		title: 'Novatar Art Space',
		id: 5,
	},
	6: {
		description: 'Novatars is the bridge between Web 2.0 and Web 3.0. It’s not only transformative in the way people use their NFTs. It is both aging and shifting to digital worlds.',
		title: 'Transformation',
		id: 6,
	},
	7: {
		description: 'The Novacity was created as a utopian safe space for any digital identity. We are to develop this space further to achieve the genuine Web 3.0 experience.',
		title: 'Vision',
		id: 7,
	},
	8: {
		description: 'NovaCity is to become tangible and to be experienced - in other words, to be a real Metaverse.',
		title: 'Metaverse',
		id: 8,
	},
};


export const RoadmapNovacity: React.FC = () => {
	return (
		<section className={styles.section} id="roadmap-novacity">
				<div className={styles.header} id={'roadmap'}>
					<h1 className={cx(styles.title, 'headline-semi-large-font')}>
						{langService.getTranslationByPath(
							'preSale',
							'MainPage',
							'roadmap',
							'title'
						)}
						<img className={styles.icon} src={lighteningIcon} alt={''} />
					</h1>
				</div>
				<div className={styles.wrapper}>
					<Image
						alt=""
						desktop={roadmapImg}
						desktop2x={roadmapImg2x}
						desktopWebp={roadmapImgWebp}
						desktopWebp2x={roadmapImgWebp2x}
						className={cx(styles.image, 'hidden-tablet')}
					/>
					<ConstrainedBox>
						<div className={styles.content}>
							{Object.values(steps).map((stage, index) => (
								<RoadmapStage key={index} {...stage} />
							))}
							<div className={(styles.fakeColumn, 'show-mobile')} style={{width: '1px'}} />
						</div>
					</ConstrainedBox>
				</div>
		</section>
	);
};
