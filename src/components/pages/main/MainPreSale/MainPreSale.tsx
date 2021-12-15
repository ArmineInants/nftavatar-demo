import React from 'react';

import { MainScreen } from 'components/pages/main/MainPreSale/MainScreen/MainScreen';
import { Roadmap } from 'components/pages/main/MainPreSale/Roadmap/Roadmap';
import { EggList } from 'components/pages/main/MainPreSale/EggListScroller/EggList';
import { OurTeam } from 'components/pages/main/MainPreSale/OurTeam/OurTeam';

import styles from 'components/pages/main/MainPreSale/MainPreSale.module.scss';
// import { PressCarousel } from 'components/pages/main/MainPreSale/PressCarousel/PressCarousel';
import { HowItWorks } from './HowItWorks/HowItWorks';
import { Evolution } from './Evolution/Evolution';
import { AvatarReservation } from './AvatarReservation/AvatarReservation';
import { JoinUs } from './JoinUs/JoinUs';
import { Gens } from './Gens/Gens';

export const MainPreSale: React.FC = () => {
	return (
		<div className={styles.main}>
			<MainScreen />
			{/* <PressCarousel /> */}
			<OurTeam />
			<HowItWorks />
			<Evolution />
			<Gens />
			<EggList />
			<AvatarReservation />
			<Roadmap />
			<JoinUs />
		</div>
	);
};
