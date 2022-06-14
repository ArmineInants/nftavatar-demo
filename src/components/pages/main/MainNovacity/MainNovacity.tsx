import React from 'react';
import ReactDOM from 'react-dom';

import { Footer } from 'components/layout/footer/Footer';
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
		<div className={styles.main} id="mainNovacity">
			<NovacityLayout />
			<NovacityMainBlock />
			<NovacityAboutBlock />
			<WhoAreNovatars />
			<Gens forNovacity />
			<AvatarReservation reserveBlockOnly forNovacity />
			<RoadmapNovacity />
			{
				ReactDOM.createPortal(
					<FixedFooter />,
					document.body
				)
			}
			<Footer
				transparent
			/>
		</div>
	);
};
