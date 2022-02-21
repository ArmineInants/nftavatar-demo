import React from 'react';

import { MainScreen } from 'components/pages/main/MainPreSale/MainScreen/MainScreen';
import { Roadmap } from 'components/pages/main/MainPreSale/Roadmap/Roadmap';
import { Advantages } from 'components/pages/main/MainPreSale/Advantage/Advantages';

import styles from 'components/pages/main/MainPreSale/MainPreSale.module.scss';
import { PressCarousel } from './PressCarousel2/PressCarousel';
import { PressAboutUs } from './PressAboutUs/PressAboutUs';
import { HowItWorks } from './HowItWorks/HowItWorks';
import { AvatarReservation } from './AvatarReservation/AvatarReservation';
import { JoinUs } from './JoinUs/JoinUs';
import { Gens } from './Gens/Gens';
import { ChooseAge } from './ChooseAge/ChooseAge';
import { Gallery } from './ListScroller/Gallery';
import { SocialMedia } from './SocialMedia/SocialMedia';
import { WhitelistBlock } from './WhitelistBlock/WhitelistBlock';
import { NovatarInBlue } from './NovatarInBlue/NovatarInBlue';
import { VerifiedAddress } from './VerifiedAddress/VerifiedAddress';
//import { Twitter } from './Twitter/Twitter';

export const MainPreSale: React.FC = () => {
	return (
		<div className={styles.main}>
			<MainScreen />
			<NovatarInBlue />
			<PressCarousel />
			<ChooseAge />
			<Advantages />
			<HowItWorks />
			<Gens />
			<Gallery />
			<SocialMedia />
			{/*
			<Twitter />
			*/}
			<AvatarReservation />
			<WhitelistBlock />
			<VerifiedAddress />
			<Roadmap />
			<PressAboutUs />
			<JoinUs />
		</div>
	);
};
