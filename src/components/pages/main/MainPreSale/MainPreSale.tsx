import React from 'react';
import LazyLoad from 'react-lazyload';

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
import { NovatarInBlue } from './NovatarInBlue/NovatarInBlue';
import { VerifiedAddress } from './VerifiedAddress/VerifiedAddress';
import { SalePhases } from './SalePhases/SalePhases';
import SalePhasesMini from './SalePhasesMini';
import { Specialness } from './Specialness/Specialness';

export const MainPreSale: React.FC = () => {
	return (
		<div className={styles.main}>
			<MainScreen />
			<SalePhasesMini />
			<NovatarInBlue />
			<PressCarousel />
			<Specialness />
			<LazyLoad offset={500} once className={styles.chooseAge}>
				<ChooseAge />
			</LazyLoad>
			<Advantages />
			<HowItWorks />
			<LazyLoad offset={500} once className={styles.gens}>
				<Gens />
			</LazyLoad>
			<Gallery />
			<LazyLoad offset={500} once>
				<SocialMedia />
			</LazyLoad>
			<SalePhases />
			<AvatarReservation />
			<VerifiedAddress />
			<Roadmap />
			<PressAboutUs />
			<JoinUs />
		</div>
	);
};
