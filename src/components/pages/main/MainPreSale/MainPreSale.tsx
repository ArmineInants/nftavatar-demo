import React from 'react';

import { MainScreen } from 'components/pages/main/MainPreSale/MainScreen/MainScreen';
import { Roadmap } from 'components/pages/main/MainPreSale/Roadmap/Roadmap';
import { Advantages } from 'components/pages/main/MainPreSale/Advantage/Advantages';

import styles from 'components/pages/main/MainPreSale/MainPreSale.module.scss';
// import { PressCarousel } from 'components/pages/main/MainPreSale/PressCarousel/PressCarousel';
import { HowItWorks } from './HowItWorks/HowItWorks';
// import { Evolution } from './Evolution/Evolution';
import { AvatarReservation } from './AvatarReservation/AvatarReservation';
import { JoinUs } from './JoinUs/JoinUs';
import { Gens } from './Gens/Gens';
import { ChooseAge } from './ChooseAge/ChooseAge';
import { Gallery } from './ListScroller/Gallery';
import { WhitelistBlock } from './WhitelistBlock/WhitelistBlock';
import { NovatarInBlue } from './NovatarInBlue/NovatarInBlue';
import { Twitter } from './Twitter/Twitter';
// import { ReactComponent as Eclipse } from 'static/backgrounds/BG-main.svg';

export const MainPreSale: React.FC = () => {
	return (
		<div className={styles.main}>
			{/* <div style={{height: '100%', overflow: 'hidden'}}> */}
			{/* <Eclipse className={styles.eclipse} /> */}

			{/* </div> */}
			<MainScreen />
			<NovatarInBlue />
			{/* <PressCarousel /> */}
			<Advantages />
			<ChooseAge />
			<HowItWorks />
			{/* <Evolution /> */}
			<Gens />
			<Gallery />
			<Twitter />
			<AvatarReservation />
			<WhitelistBlock />
			<Roadmap />
			<JoinUs />
		</div>
	);
};
