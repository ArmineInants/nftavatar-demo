import React from 'react';
import ReactDOM from 'react-dom';
// import LazyLoad from 'react-lazyload';

import styles from 'components/pages/main/MainNovacity/MainNovacity.module.scss';
import { AvatarReservation } from '../MainPreSale/AvatarReservation/AvatarReservation';
import { Gens } from '../MainPreSale/Gens/Gens';
import { NovacityMainBlock } from './NovacityMainBlock/NovacityMainBlock';
import { NovacityAboutBlock } from './NovacityAboutBlock/NovacityAboutBlock';
import { RoadmapNovacity } from './RoadmapNovacity/RoadmapNovacity';
import { WhoAreNovatars } from './WhoAreNovatars/WhoAreNovatars';
import { FixedFooter } from './FixedFooter/FixedFooter';
import { NovacityLayout } from './layout/NovacityLayout';
import {Footer} from "../../../layout/footer/Footer";

export const MainNovacity: React.FC = () => {

	return (
		<div className={styles.main} id="father">
			<NovacityLayout />
			<NovacityMainBlock />
			<NovacityAboutBlock />
			<WhoAreNovatars />
			{/*<LazyLoad offset={500} once className={styles.gens}>*/}
				<Gens forNovacity />
			{/*</LazyLoad>*/}
			<AvatarReservation reserveBlockOnly forNovacity />
			<RoadmapNovacity />
			{
				ReactDOM.createPortal(
					<FixedFooter />,
					document.body
				)
			}
			{/*<FixedFooter />*/}
			<Footer
				transparent
			/>
		</div>
	);
};
