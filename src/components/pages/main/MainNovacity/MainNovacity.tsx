import React from 'react';
import LazyLoad from 'react-lazyload';

import styles from 'components/pages/main/MainNovacity/MainNovacity.module.scss';
import { AvatarReservation } from '../MainPreSale/AvatarReservation/AvatarReservation';
import { Gens } from '../MainPreSale/Gens/Gens';
import { NovacityMainBlock } from './NovacityMainBlock/NovacityMainBlock';
import { NovacityAboutBlock } from './NovacityAboutBlock/NovacityAboutBlock';
import { RoadmapNovacity } from './RoadmapNovacity/RoadmapNovacity';
import { WhoAreNovatars } from './WhoAreNovatars/WhoAreNovatars';
import { FixedFooter } from './FixedFooter/FixedFooter';
import { NovacityLayout } from './layout/NovacityLayout';

export const MainNovacity: React.FC = () => {

	return (
		<div className={styles.main}>
			<NovacityLayout />
			<NovacityMainBlock />
			<NovacityAboutBlock />
			<WhoAreNovatars />
			<LazyLoad offset={500} once className={styles.gens}>
				<Gens forNovacity />
			</LazyLoad>
			<AvatarReservation reserveBlockOnly forNovacity />
			<RoadmapNovacity />
			<FixedFooter />
		</div>
	);
};
