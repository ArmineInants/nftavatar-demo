import React from 'react';

import { MainScreen } from 'components/pages/main/MainCommon/MainScreen/MainScreen';
import { MakesMoney } from 'components/pages/main/MainCommon/MakesMoney/MakesMoney';
import { Features } from 'components/pages/main/MainCommon/Features/Features';
import { About } from 'components/pages/main/MainCommon/About/About';
import { PumpUp } from 'components/pages/main/MainCommon/PumpUp/PumpUp';
import { BuyDragon } from 'components/pages/main/MainCommon/BuyDragon/BuyDragon';
import { JoinToUs } from 'components/pages/main/MainCommon/JoinToUs/JoinToUs';
import { VideoSection } from 'components/pages/main/MainCommon/VideoSection/VideoSection';

export const MainCommon: React.FC = () => {
	return (
		<React.Fragment>
			<MainScreen />
			<MakesMoney />
			<Features />
			<About />
			<PumpUp />
			<BuyDragon />
			<JoinToUs />
			<VideoSection />
		</React.Fragment>
	);
};
