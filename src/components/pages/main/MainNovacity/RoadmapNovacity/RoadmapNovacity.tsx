import React from 'react';
import cx from 'classnames';

import Image from 'components/common/Image';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';

import { RoadmapStage, IRoadmapStage } from './RoadmapStage/RoadmapStage';
import first from  './images/1.png';
import second from  './images/2.jpg';
import third from  './images/3.jpg';
import fourth from  './images/4.jpg';
import fifth from  './images/5.png';
import sixth from  './images/6.jpg';
import seventh from  './images/7.png';
import eighth from  './images/8.png';
import nine from  './images/9.jpg';
import ten from  './images/10.jpg';

// import roadmapBackgroundMobile from './images/roadmap-background_mobile.png';
// import roadmapBackgroundMobile2x from './images/roadmap-background_mobile@2x.png';
// import roadmapBackgroundMobileWebp from './images/roadmap-background_mobile.webp';
// import roadmapBackgroundMobile2xWebp from './images/roadmap-background_mobile@2x.webp';
//
// import roadmapBackgroundTablet from './images/roadmap-background_tablet.png';
// import roadmapBackgroundTablet2x from './images/roadmap-background_tablet@2x.png';
// import roadmapBackgroundTabletWebp from './images/roadmap-background_tablet.webp';
// import roadmapBackgroundTablet2xWebp from './images/roadmap-background_tablet@2x.webp';

import roadmapBackground from './images/roadmap-background.svg';
import roadmapBackgroundLarge from './images/roadmap-background_large.svg';
import roadmapBackgroundLaptop from './images/roadmap-background_laptop.svg';
import roadmapBackgroundTablet from './images/roadmap-background_tablet.svg';
import roadmapBackgroundMobile from './images/roadmap-background_mobile.svg';
import roadmapBackgroundWatch from './images/roadmap-background_watch.svg';

import styles from './RoadmapNovacity.module.scss';

const steps: IRoadmapStage[] = [
	{
		icon: first,
		title: 'The Start',
		description: 'Novatars are set to revolutionize people’s experience with NFTs. They are here to be your unique Digital Identity and your Body in a Web 3.0 world.',
	},
	{
		icon: second,
		title: 'Novatars Aging',
		description: 'Novatars are born as babies and are the first-ever NFT-avatars to age. Their aging is not random, and each baby is born with a set of genes, making them unique.',
	},
	{
		icon: third,
		description: ' We are offering a unique digital identity to be used not only in Web 2.0 social media but in the emerging digital future. Novatars are diverse and inclusive - they are to represent your individuality freely.',
		title: 'Your Own NOVatar',
	},
	{
		icon: fourth,
		description: 'WebScapes welcomes anyone who claimed their Novatar identity and is ready to become their new home.',
		title: 'The World Between Worlds',
	},
	{
		icon: fifth,
		description: 'Novatars’ world is not only about individual freedom - it is about artistic one. NovatarCity will include a unique art space where talented artists exhibit their works.',
		title: 'Novatar Art Space',
	},
	{
		icon: sixth,
		description: 'Novatars is the bridge between Web 2.0 and Web 3.0. It’s not only transformative in the way people use their NFTs. It is both aging and shifting to digital worlds.',
		title: 'Transformation',
	},
	{
		icon: seventh,
		description: 'The NovatarCity was created as a utopian safe space for any digital identity. We are to develop this space further to achieve the genuine Web 3.0 experience.',
		title: 'Vision',
	},
	{
		icon: eighth,
		description: 'NovatarCity is to become tangible and to be experienced - in other words, to be a real Metaverse.',
		title: 'Metaverse',
	},
	{
		icon: nine,
		title: 'The Ever-expanding City',
		description: 'NovatarCity will constantly be enhanced with new levels: digital art gallery, casino, lounge, and more. Some places will be exclusive for Novatar owners, and some adult ones like "Cabaret" will require to have an adult Novatar.',
	},
	{
		icon: ten,
		description:`'Novatar owners will be able to purchase digital apartments in Novacity and furnish them as they wish. Apartments' prices will range according to a location in NovatarCity and interior design. The first 5000 apartments will be gifted to Novatar owners.`,
		title: 'Digital Real Estate',
	},
];

export const Roadmap: React.FC = () => (
	<section className={styles.roadmap} id="roadmap-novacity">
		<h1 className={cx(styles.title, 'headline-semi-large-font')}  id={'roadmap'}>
			Roadmap
		</h1>
		<ConstrainedBox wrapperClass={styles.wrapper}>
			<div className={styles.content}>
				{steps.map((stage, index) => (
					<RoadmapStage
						key={index}
						number={index + 1}
						{...stage}
					/>
				))}
			</div>
		</ConstrainedBox>
		<Image
			alt=""
			className={styles.background}
			large={roadmapBackgroundLarge}
			desktop={roadmapBackground}
			laptop={roadmapBackgroundLaptop}
			tablet={roadmapBackgroundTablet}
			mobile={roadmapBackgroundMobile}
			watch={roadmapBackgroundWatch}
		/>
	</section>
);
