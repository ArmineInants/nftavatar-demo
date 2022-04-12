import React from 'react';
import LazyLoad from 'react-lazyload';

import { MainScreen } from 'components/pages/main/MainPreSale/MainScreen/MainScreen';
import { Roadmap } from 'components/pages/main/MainPreSale/Roadmap/Roadmap';
import { Advantages } from 'components/pages/main/MainPreSale/Advantage/Advantages';

import styles from 'components/pages/main/MainPreSale/MainPreSale.module.scss';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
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
import { SubscribeForUpdates } from '../../user/SubscribeForUpdates/SubscribeForUpdates';

export const MainPreSale: React.FC = () => {
	return (
		<div className={styles.main}>
			<MainScreen />
			<ConstrainedBox>
				<SubscribeForUpdates />
			</ConstrainedBox>
			<NovatarInBlue />
			<PressCarousel />
			<LazyLoad offset={500} once>
				<ChooseAge />
			</LazyLoad>
			<Advantages />
			<HowItWorks />
			<LazyLoad offset={500} once>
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
