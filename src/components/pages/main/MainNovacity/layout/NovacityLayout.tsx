import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';

import { ERoute } from 'enum/route';
import styles from 'components/pages/main/MainNovacity/layout/NovacityLayout.module.scss';

import Image from 'components/common/Image';
import block1LeftDesktop from './images/block-1-left-side_desktop.png';
import block1LeftDesktopWebp from './images/block-1-left-side_desktop.webp';
import block1LeftDesktop2x from './images/block-1-left-side_desktop@2x.png';
import block1LeftDesktop2xWebp from './images/block-1-left-side_desktop@2x.webp';
import block1LeftMobile from './images/block-1-left-side_mobile.png';
import block1LeftMobileWebp from './images/block-1-left-side_mobile.webp';
import block1LeftMobile2x from './images/block-1-left-side_mobile@2x.png';
import block1LeftMobile2xWebp from './images/block-1-left-side_mobile@2x.webp';

import block1RightDesktop from './images/block-1-right-side_desktop.png';
import block1RightDesktopWebp from './images/block-1-right-side_desktop.webp';
import block1RightDesktop2x from './images/block-1-right-side_desktop@2x.png';
import block1RightDesktop2xWebp from './images/block-1-right-side_desktop@2x.webp';
import block1RightMobile from './images/block-1-right-side_mobile.png';
import block1RightMobileWebp from './images/block-1-right-side_mobile.webp';
import block1RightMobile2x from './images/block-1-right-side_mobile@2x.png';
import block1RightMobile2xWebp from './images/block-1-right-side_mobile@2x.webp';

import constructionLeftDesktop from './images/construction-left_desktop.png';
import constructionLeftDesktopWebp from './images/construction-left_desktop.webp';
import constructionLeftDesktop2x from './images/construction-left_desktop@2x.png';
import constructionLeftDesktop2xWebp from './images/construction-left_desktop@2x.webp';
import constructionLeftMobile from './images/construction-left_mobile.png';
import constructionLeftMobileWebp from './images/construction-left_mobile.webp';
import constructionLeftMobile2x from './images/construction-left_mobile@2x.png';
import constructionLeftMobile2xWebp from './images/construction-left_mobile@2x.webp';

import constructionRightDesktop from './images/construction-right_desktop.png';
import constructionRightDesktopWebp from './images/construction-right_desktop.webp';
import constructionRightDesktop2x from './images/construction-right_desktop@2x.png';
import constructionRightDesktop2xWebp from './images/construction-right_desktop@2x.webp';
import constructionRightMobile from './images/construction-right_mobile.png';
import constructionRightMobileWebp from './images/construction-right_mobile.webp';
import constructionRightMobile2x from './images/construction-right_mobile@2x.png';
import constructionRightMobile2xWebp from './images/construction-right_mobile@2x.webp';

import casinoDesktop from './images/casino_desktop.png';
import casinoDesktopWebp from './images/casino_desktop.webp';
import casinoDesktop2x from './images/casino_desktop@2x.png';
import casinoDesktop2xWebp from './images/casino_desktop@2x.webp';
import casinoMobile from './images/casino_mobile.png';
import casinoMobileWebp from './images/casino_mobile.webp';
import casinoMobile2x from './images/casino_mobile@2x.png';
import casinoMobile2xWebp from './images/casino_mobile@2x.webp';

import block2LeftDesktop from './images/block-3-left-side_desktop.png';
import block2LeftDesktopWebp from './images/block-3-left-side_desktop.webp';
import block2LeftDesktop2x from './images/block-3-left-side_desktop@2x.png';
import block2LeftDesktop2xWebp from './images/block-3-left-side_desktop@2x.webp';
import block2LeftMobile from './images/block-3-left-side_mobile.png';
import block2LeftMobileWebp from './images/block-3-left-side_mobile.webp';
import block2LeftMobile2x from './images/block-3-left-side_mobile@2x.png';
import block2LeftMobile2xWebp from './images/block-3-left-side_mobile@2x.webp';

import block2RightDesktop from './images/block-3-right-side_desktop.png';
import block2RightDesktopWebp from './images/block-3-right-side_desktop.webp';
import block2RightDesktop2x from './images/block-3-right-side_desktop@2x.png';
import block2RightDesktop2xWebp from './images/block-3-right-side_desktop@2x.webp';
import block2RightMobile from './images/block-3-right-side_mobile.png';
import block2RightMobileWebp from './images/block-3-right-side_mobile.webp';
import block2RightMobile2x from './images/block-3-right-side_mobile@2x.png';
import block2RightMobile2xWebp from './images/block-3-right-side_mobile@2x.webp';

import block3Desktop from './images/block4-5-clear_desktop.png';
import block3DesktopWebp from './images/block4-5-clear_desktop.webp';
import block3Clear from './images/block4-5clear.png';
import block3ClearWebp from './images/block4-5clear.webp';
import block3ClearMobile from './images/block4-5clear_mobile.png';
import block3ClearMobileWebp from './images/block4-5clear_mobile.webp';

import catLaptop from './images/cat_laptop.png';
import catLaptopWebp from './images/cat_laptop.webp';
import catDesktop from './images/cat_desktop@2x.png';
import catDesktopWebp from './images/cat_desktop@2x.webp';

import block4Desktop from './images/block6_desktop.png';
import block4DesktopWebp from './images/block6_desktop.webp';
import block4Desktop2x from './images/block6_desktop@2x.png';
import block4Desktop2xWebp from './images/block6_desktop@2x.webp';
import block4Mobile from './images/block6_mobile.png';
import block4MobileWebp from './images/block6_mobile.webp';
import block4Mobile2x from './images/block6_mobile@2x.png';
import block4Mobile2xWebp from './images/block6_mobile@2x.webp';

// import airship from './images/airship.png';
// import airshipWebp from './images/airship.webp';
// import airship2x from './images/airship@2x.png';
// import airship2xWebp from './images/airship@2x.webp';

// import flyingHouse from './images/flying-house.png';
// import flyingHouseWebp from './images/flying-house.webp';
// import flyingHouse2x from './images/flying-house@2x.png';
// import flyingHouse2xWebp from './images/flying-house@2x.webp';

import bridgeLarge from './images/bridge_large.png';
import bridgeLargeWebp from './images/bridge_large.webp';
import bridgeLarge2x from './images/bridge_large@2x.png';
import bridgeLarge2xWebp from './images/bridge_large@2x.webp';
import bridgeDesktop from './images/bridge_desktop.png';
import bridgeDesktopWebp from './images/bridge_desktop.webp';
import bridgeDesktop2x from './images/bridge_desktop@2x.png';
import bridgeDesktop2xWebp from './images/bridge_desktop@2x.webp';
import bridgeMobile from './images/bridge_mobile.png';
import bridgeMobileWebp from './images/bridge_mobile.webp';
import bridgeMobile2x from './images/bridge_mobile@2x.png';
import bridgeMobile2xWebp from './images/bridge_mobile@2x.webp';

import train from './images/train.png';
import trainWebp from './images/train.webp';
import train2x from './images/train@2x.png';
import train2xWebp from './images/train@2x.webp';

import car1 from './images/car1@2x.png';
import car1Webp from './images/car1@2x.webp';
import car1shadow from './images/car1shadow@2x.png';
import car1shadowWebp from './images/car1shadow@2x.webp';
import car2 from './images/car2@2x.png';
import car2Webp from './images/car2@2x.webp';
import car2shadow from './images/car2shadow@2x.png';
import car2shadowWebp from './images/car2shadow@2x.webp';

import grafityBtn from './images/grafityBtn.png';

import { ExitIcon } from 'components/common/icons/ExitIcon';
import Lottie from 'react-lottie-player';
import { isWatchWidth, isMobileWidth, isMobileOrTabletWidth, isLaptopWidth } from 'utils/responsive';
import line1 from '../layout/lottie/line_1.json';
import line1Laptop from '../layout/lottie/line_1_laptop.json';
import line1Tablet from '../layout/lottie/line_1_tablet.json';
import line1Mobile from '../layout/lottie/line_1_mobile.json';
import line1Watch from '../layout/lottie/line_1_watch.json';
import line2 from '../layout/lottie/line_2.json';
import line2Laptop from '../layout/lottie/line_2_laptop.json';
import line2Tablet from '../layout/lottie/line_2_tablet.json';
import line2Mobile from '../layout/lottie/line_2_mobile.json';
import line2Watch from '../layout/lottie/line_2_watch.json';
import line3 from '../layout/lottie/line_3.json';
import line3Laptop from '../layout/lottie/line_3_laptop.json';
import line3Tablet from '../layout/lottie/line_3_tablet.json';
import line3Mobile from '../layout/lottie/line_3_mobile.json';
import line3Watch from '../layout/lottie/line_3_watch.json';

import line4 from '../layout/lottie/line_4.json';
import line4Laptop from '../layout/lottie/line_4_laptop.json';
import line4Tablet from '../layout/lottie/line_4_tablet.json';

import line5 from '../layout/lottie/line_5.json';
import line5Laptop from '../layout/lottie/line_5_laptop.json';
import line5Tablet from '../layout/lottie/line_5_tablet.json';
import line5Mobile from '../layout/lottie/line_4_mobile.json';
import line5Watch from '../layout/lottie/line_4_watch.json';

import line6 from '../layout/lottie/line_6.json';
import line6Laptop from '../layout/lottie/line_6_laptop.json';
import line6Tablet from '../layout/lottie/line_6_tablet.json';
import line6Mobile from '../layout/lottie/line_5_mobile.json';
import line6Watch from '../layout/lottie/line_5_watch.json';
import { controller } from 'controllers/RootController';
import { observer } from 'mobx-react-lite';

export const NovacityLayout: React.FC = observer(() => {
	const history = useHistory();

	const [isOpenedTooltip, setIsOpenedTooltip] = useState(true);
	const {playLottie1, playLottie2, playLottie3, playLottie4, playLottie5, playLottie6} = controller.home.appearingNovacity;
	let lottie1 = line1;
	let lottie2 = line2;
	let lottie3: any = line3;
	let lottie4: any = line4;
	let lottie5: any = line5;
	let lottie6: any = line6;
	if (isWatchWidth()) {
		lottie1 = line1Watch;
		lottie2 = line2Watch;
		lottie3 = line3Watch;
		lottie5 = line5Watch;
		lottie6 = line6Watch;
	} else if (isMobileWidth()) {
		lottie1 = line1Mobile;
		lottie2 = line2Mobile;
		lottie3 = line3Mobile;
		lottie5 = line5Mobile;
		lottie6 = line6Mobile;
	} else if (isMobileOrTabletWidth()) {
		lottie1 = line1Tablet;
		lottie2 = line2Tablet;
		lottie3 = line3Tablet;
		lottie4 = line4Tablet;
		lottie5 = line5Tablet;
		lottie6 = line6Tablet;
	}  else if (isLaptopWidth()) {
		lottie1 = line1Laptop;
		lottie2 = line2Laptop;
		lottie3 = line3Laptop;
		lottie4 = line4Laptop;
		lottie5 = line5Laptop;
		lottie6 = line6Laptop;
	}

	const constructed = true;

	const goToGraffiti = () => {
		history.push(ERoute.Graffiti);
	};

	return (
		<>
			<div className={styles.layout} id={'cityBG'}>
				<Lottie id={'lottie1'} className={styles.lottie1} animationData={lottie1} play={playLottie1} loop={false} />
				<Lottie id={'lottie2'} className={styles.lottie2} animationData={lottie2} play={playLottie2} loop={false} />
				<Lottie id={'lottie3'} className={styles.lottie3} animationData={lottie3} play={playLottie3} loop={false} />
				<Lottie id={'lottie4'} className={styles.lottie4} animationData={lottie4} play={playLottie4} loop={false} />
				<Lottie id={'lottie5'} className={styles.lottie5} animationData={lottie5} play={playLottie5} loop={false} />
				<Lottie id={'lottie6'} className={styles.lottie6} animationData={lottie6} play={playLottie6} loop={false} />
				<Image
					id={'novacity-block1-left'}
					alt=""
					className={styles.block1Left}
					desktop={block1LeftDesktop}
					desktop2x={block1LeftDesktop2x}
					desktopWebp={block1LeftDesktopWebp}
					desktopWebp2x={block1LeftDesktop2xWebp}
					mobile={block1LeftMobile}
					mobile2x={block1LeftMobile2x}
					mobileWebp={block1LeftMobileWebp}
					mobileWebp2x={block1LeftMobile2xWebp}
				/>

				<Image
					id={'novacity-block1-right'}
					alt=""
					className={styles.block1Right}
					desktop={block1RightDesktop}
					desktop2x={block1RightDesktop2x}
					desktopWebp={block1RightDesktopWebp}
					desktopWebp2x={block1RightDesktop2xWebp}
					mobile={block1RightMobile}
					mobile2x={block1RightMobile2x}
					mobileWebp={block1RightMobileWebp}
					mobileWebp2x={block1RightMobile2xWebp}
				/>
				<Image
					id={'novacity-construction-left'}
					alt=""
					className={styles.constructionLeft}
					desktop={constructionLeftDesktop}
					desktop2x={constructionLeftDesktop2x}
					desktopWebp={constructionLeftDesktopWebp}
					desktopWebp2x={constructionLeftDesktop2xWebp}
					mobile={constructionLeftMobile}
					mobile2x={constructionLeftMobile2x}
					mobileWebp={constructionLeftMobileWebp}
					mobileWebp2x={constructionLeftMobile2xWebp}
				/>
				{constructed ?
					<Image
						id={'novacity-casino'}
						alt=""
						className={styles.casino}
						desktop={casinoDesktop}
						desktop2x={casinoDesktop2x}
						desktopWebp={casinoDesktopWebp}
						desktopWebp2x={casinoDesktop2xWebp}
						mobile={casinoMobile}
						mobile2x={casinoMobile2x}
						mobileWebp={casinoMobileWebp}
						mobileWebp2x={casinoMobile2xWebp}
					/>
					:
					<Image
						id={'novacity-construction-right'}
						alt=""
						className={styles.constructionRight}
						desktop={constructionRightDesktop}
						desktop2x={constructionRightDesktop2x}
						desktopWebp={constructionRightDesktopWebp}
						desktopWebp2x={constructionRightDesktop2xWebp}
						mobile={constructionRightMobile}
						mobile2x={constructionRightMobile2x}
						mobileWebp={constructionRightMobileWebp}
						mobileWebp2x={constructionRightMobile2xWebp}
					/>
				}

				<Image
					alt=""
					id={'novacity-block2-left'}
					className={styles.block2Left}
					desktop={block2LeftDesktop}
					desktop2x={block2LeftDesktop2x}
					desktopWebp={block2LeftDesktopWebp}
					desktopWebp2x={block2LeftDesktop2xWebp}
					mobile={block2LeftMobile}
					mobile2x={block2LeftMobile2x}
					mobileWebp={block2LeftMobileWebp}
					mobileWebp2x={block2LeftMobile2xWebp}
				/>

				<Image
					alt=""
					id={'novacity-block2-right'}
					className={styles.block2Right}
					desktop={block2RightDesktop}
					desktop2x={block2RightDesktop2x}
					desktopWebp={block2RightDesktopWebp}
					desktopWebp2x={block2RightDesktop2xWebp}
					mobile={block2RightMobile}
					mobile2x={block2RightMobile2x}
					mobileWebp={block2RightMobileWebp}
					mobileWebp2x={block2RightMobile2xWebp}
				/>

				<Image
					alt=""
					id={'novacity-block3'}
					className={styles.block3}
					desktop={block3Desktop}
					desktopWebp={block3DesktopWebp}
					laptop={block3Clear}
					laptopWebp={block3ClearWebp}
					mobile={block3ClearMobile}
					mobileWebp={block3ClearMobileWebp}
				/>

				{!isWatchWidth() &&
					<Image
						alt=""
						id={'cat'}
						className={(styles.cat)}
						laptop={catLaptop}
						laptopWebp={catLaptopWebp}
						desktop={catDesktop}
						desktopWebp={catDesktopWebp}
					/>
				}

				<div className={styles.block4}>
					<Image
						alt=""
						desktop={block4Desktop}
						desktop2x={block4Desktop2x}
						desktopWebp={block4DesktopWebp}
						desktopWebp2x={block4Desktop2xWebp}
						mobile={block4Mobile}
						mobile2x={block4Mobile2x}
						mobileWebp={block4MobileWebp}
						mobileWebp2x={block4Mobile2xWebp}
					/>

				</div>

				{/* <Image
					alt=""
					id={'airship'}
					className={styles.airship}
					desktop={airship}
					desktop2x={airship2x}
					desktopWebp={airshipWebp}
					desktopWebp2x={airship2xWebp}
					mobile={airship}
					mobile2x={airship}
					mobileWebp={airshipWebp}
					mobileWebp2x={airshipWebp}
				/>
				{!isWatchWidth() &&
					<Image
						id={'flyingHouse'}
						alt=""
						className={styles.flyingHouse}
						desktop={flyingHouse}
						desktop2x={flyingHouse2x}
						desktopWebp={flyingHouseWebp}
						desktopWebp2x={flyingHouse2xWebp}
						mobile={flyingHouse}
						mobile2x={flyingHouse}
						mobileWebp={flyingHouseWebp}
						mobileWebp2x={flyingHouseWebp}
					/>
				} */}
				<Image
					alt=""
					className={styles.bridge}
					desktop={bridgeDesktop}
					desktop2x={bridgeDesktop2x}
					desktopWebp={bridgeDesktopWebp}
					desktopWebp2x={bridgeDesktop2xWebp}
					large={bridgeLarge}
					large2x={bridgeLarge2x}
					largeWebp={bridgeLargeWebp}
					largeWebp2x={bridgeLarge2xWebp}
					mobile={bridgeMobile}
					mobile2x={bridgeMobile2x}
					mobileWebp={bridgeMobileWebp}
					mobileWebp2x={bridgeMobile2xWebp}
				/>
				<Image
					alt=""
					id={'train'}
					className={styles.train}
					desktop={train}
					desktop2x={train2x}
					desktopWebp={trainWebp}
					desktopWebp2x={train2xWebp}
					mobile={train}
					mobile2x={train}
					mobileWebp={trainWebp}
					mobileWebp2x={trainWebp}
				/>
				{!isWatchWidth() &&
					<>
						<Image
							alt=""
							className={styles.car1}
							desktop={car1}
							desktopWebp={car1Webp}
						/>
						<Image
							alt=""
							className={styles.car1shadow}
							desktop={car1shadow}
							desktopWebp={car1shadowWebp}
						/>
						<Image
							alt=""
							className={styles.car2}
							desktop={car2}
							desktopWebp={car2Webp}
						/>
						<Image
							alt=""
							className={styles.car2shadow}
							desktop={car2shadow}
							desktopWebp={car2shadowWebp}
						/>
					</>
				}
			</div>
			<div id={'graffityBtn'} className={styles.grafityBtn}>
				<img
					src={grafityBtn}
					alt={''}
					onClick={goToGraffiti}
					id="graffity"
				/>
				{!!isOpenedTooltip && localStorage.getItem('graffity-wall-btn') !== 'true' &&
					<div className={styles.tooltip}>
						<p>GRAFFITI WALL</p>
						<p>Try to add your nickname!</p>
						<button
							onClick={() => {
								setIsOpenedTooltip(false);
								localStorage.setItem('graffity-wall-btn', 'true')
							}}
						>
							<ExitIcon className={styles.exit} />
						</button>
					</div>
				}
			</div>
		</>
	);
});
