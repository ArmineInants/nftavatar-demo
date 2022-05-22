import React from 'react';
import LazyLoad from 'react-lazyload';
// import { Roadmap } from 'components/pages/main/MainPreSale/Roadmap/Roadmap';

import styles from 'components/pages/main/MainNovacity/MainNovacity.module.scss';
import { AvatarReservation } from '../MainPreSale/AvatarReservation/AvatarReservation';
import { Gens } from '../MainPreSale/Gens/Gens';
import { NovacityMainBlock } from './NovacityMainBlock/NovacityMainBlock';
import { NovacityAboutBlock } from './NovacityAboutBlock/NovacityAboutBlock';

export const MainNovacity: React.FC = () => {

	return (
		<div className={styles.main}>
			<NovacityMainBlock />
			<NovacityAboutBlock />
			<NovacityMainBlock />
			<LazyLoad offset={500} once className={styles.gens}>
				<Gens forNovacity />
			</LazyLoad>
			<AvatarReservation reserveBlockOnly forNovacity />
			<NovacityAboutBlock />
			{/* <Roadmap /> */}
		</div>
	);
};
