import React, { useState } from 'react';
import cx from 'classnames';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import style from 'components/pages/main/MainPreSale/MainScreen/MainScreen.module.scss';
import avatars from 'static/images/MainPage/evolution2.png';
import { Button } from 'components/common/buttons/Button/Button';
// import { BlurredFigure } from 'components/common/BlurredFigure/BlurredFigure';
// import { langService } from 'services/LangService';
//import { DISCORD_LINK } from 'constants/socials';
// import { ERoute } from 'enum/route';
// import { ReactComponent as DiscordIcon } from 'static/icons/Socials/white/discord.svg';
// import { ReactComponent as TwitterIcon } from 'static/icons/Socials/white/twitter.svg';
import { observer } from 'mobx-react-lite';
// import { Button } from 'components/common/buttons/Button/Button';
// import { RightArrowIcon } from 'components/common/icons/RightArrowIcon';
// import { viewportScrollTo } from 'utils/viewport';
// import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
// import { DISCORD_LINK } from 'constants/socials';
// import { TWITTER_LINK } from 'constants/socials';
import { ReactComponent as ArrowIcon } from 'static/icons/ArrowRight.svg';
import { map, range } from 'lodash';
import { mainVideoPath } from 'constants/static';
import { controller } from 'controllers/RootController';
import { Timer } from './Timer/Timer';
import { viewportScrollTo } from 'utils/viewport';
import { PRESALE_DATE } from 'constants/constants';
import { Socials, socialTypes } from 'components/common/Socials/Socials';
// import eclipse from 'static/images/MainPage/pre-sale-eclipse/eclipse-round.svg';
// import { isMobileOrTabletWidth } from 'utils/responsive';
// import { ReactComponent as DiscorBracket } from './bracket.svg';
// const FIRST_STAGE_EGGS_AMOUNT =
// 	EGGS_STAGING_CONFIG[1].random.total +
// 	EGGS_STAGING_CONFIG[1].epic.total +
// 	EGGS_STAGING_CONFIG[1].legendary.total;
//
// const SECOND_STAGE_EGGS_AMOUNT =
// 	EGGS_STAGING_CONFIG[2].random.total +
// 	EGGS_STAGING_CONFIG[2].epic.total +
// 	EGGS_STAGING_CONFIG[2].legendary.total;

// const HACKEN_URL = 'https://hacken.io/audits/#crypto_dragons';
const imagesList = {
	1: avatars,
	2: '',
};

export const MainScreen: React.FC = observer(() => {
	const [currentImage, setCurrentImage] = useState(1);
	// const { openVideoModal } = controller.home.video;
	const onTimerClickHandler = () => {
		viewportScrollTo('presale-stages');
	};

	const { isPresaleDateNotExpired } = controller.home;
	// const { presaleEggs /*reserve, userAvailableEggsToBuyCount, userReservedEggs*/ } =
	// 	controller.home.reserveEggsController;
	// const { width } = useWindowDimensions();
	// const { finalStageSteps } = controller.home.reserveEggsController;

	// const sliderSettings = {
	// 	slidesToShow: 1,
	// 	arrows: false,
	// 	infinite: false,
	// 	variableWidth: true,
	// };

	// const isSoldOut =
	// 	presaleEggs.random.left !== undefined &&
	// 	presaleEggs.epic.left !== undefined &&
	// 	presaleEggs.legendary.left !== undefined
	// 		? presaleEggs.random.left + presaleEggs.epic.left + presaleEggs.legendary.left === 0
	// 		: // && presaleEggs.random.price === 0.75
	// 		  false;

	// const totalEggs =
	// 	presaleEggs.random.total && presaleEggs.epic.total && presaleEggs.legendary.total
	// 		? presaleEggs.random.total + presaleEggs.epic.total + presaleEggs.legendary.total
	// 		: 0;

	// const onButtonClickHandler = () => {
	// 	viewportScrollTo('avatar-reservation');
	// };

	const slide = (side: 'left' | 'right') => {
		// const bar = document.getElementById('scrollable-bar');
		if (side === 'left' && currentImage !== 1) {
			setCurrentImage(currentImage - 1);
			// if (bar && currentImage < Object.keys(imagesList).length - 2 && currentImage > 2) {
			// 	// bar.scrollTo({ left: bar.scrollLeft - 32, behavior: 'smooth' });
			// 	const translate: number =
			// 		Number(bar.style.transform.substring(11).slice(0, -3)) || 0;
			// 	if ((currentImage * 32 + translate) / 32 <= 2) {
			// 		bar.style.transform = `translateX(${32 + translate}px)`;
			// 	}
			// }
		} else if (side === 'right' && currentImage !== Object.keys(imagesList).length) {
			setCurrentImage(currentImage + 1);
			// if (bar && currentImage > 3 && currentImage < Object.keys(imagesList).length - 1) {
			// 	// bar.scrollTo({ left: bar.scrollLeft + 32, behavior: 'smooth' });
			// 	const translate: number =
			// 		Number(bar.style.transform.substring(11).slice(0, -3)) || 0;
			// 	if ((currentImage * 32 + translate) / 32 > 3) {
			// 		bar.style.transform = `translateX(${-32 + translate}px)`;
			// 	}
			// }
		}
	};

	return (
		<section className={style.mainScreen}>
			{/* <div className={style.eclipse} />  */}
			{/* <div className={style.eclipse1} /> */}
			{/*<img src={eclipse} alt={''} className={style.eclipse2} />*/}
			{/* <div className={style.gatesBG} /> */}
			<div className={style.sectionInner}>
				<ConstrainedBox boxClass={style.box}>
					{/* <div className={style.blurred}>
						<BlurredFigure className={style.blurredEllipse1} figure="ellipse" />
						<BlurredFigure className={style.blurredEllipse2} figure="ellipse" />
					</div> */}
					<div className={style.center}>
						<h1 className={cx(style.title, 'headline-large-font')}>
							<span className={cx(style.subtitle, 'headline-large-font')}>
								NFT avatars that
							</span>
							<span>grow up</span>
						</h1>
						<p className={'body-font-20'}>
							A limited collection of NFT avatars which can age from a baby to an
							adult.
						</p>
						<div className={style.buttonWrapper}>
							<Button
								// buttonType="void"
								size="small"
								disabled={false}
								onClick={() => viewportScrollTo('avatar-reservation')}
								isLoading={false}
								widht={264}
								height={64}
								brackets
							>
								Join pre sale
								{/* <>
									<DiscordIcon className={style.btnIcon} />
									<span>Join OUR discord</span>
								</> */}
							</Button>
							<Socials
								listClass={style.socialLinks}
								theme="bordered"
								iconsList={[socialTypes.twitter, socialTypes.discord]}
							/>
						</div>
						{/* <a
							href={TWITTER_LINK}
							target={'_blank'}
							rel="noreferrer"
							className={cx(style.twitterWrapper, 'body-font-16')}
						>
							<Button
								// buttonType="void"
								size="small"
								buttonType={'transparent'}
								disabled={false}
								onClick={() => ''}
								isLoading={false}
								widht={361}
								height={64}
								heightToWidth={'thin'}
								// brackets
							>

								<>
									<TwitterIcon className={style.btnIcon} />
									<span>Follow us on Twitter</span>
								</>
							</Button>
						</a> */}
					</div>
					<div>
						<div className={style.avatarsContainer}>
							{/* <picture>
								<source srcSet={avatarsMob} media="(min-width: 767px)" />
								<img src={avatars} className={style.avatarWrapper} alt="babyAndWoman" />
							</picture> */}
							<img
								src={(imagesList as any)[currentImage] as string}
								className={style.avatarWrapper}
								alt="baby and woman Novatars"
								style={{ display: currentImage === 1 ? 'block' : 'none' }}
								loading={'lazy'}
							/>
							<video
								autoPlay
								muted={true}
								loop
								controls={false}
								preload="metadata"
								poster="https://pin.it/5fZHwwX"
								playsInline
								style={{ display: currentImage === 2 ? 'block' : 'none' }}
								// disablePictureInPicture
							>
								<source src={mainVideoPath + '#t=0.1'} type="video/mp4" />
							</video>
						</div>
						<div className={style.navigationWrapper}>
							<div
								className={cx(
									style.navigationButton,
									style.navLeft,
									currentImage > 1 && style.navActive
								)}
								onClick={() => slide('left')}
							>
								<ArrowIcon />
							</div>
							<div className={style.progressBarVisible}>
								<div
									className={style.progressBar}
									// style={{ width: `${32 * Object.keys(imagesList).length}px` }}
								>
									{map(range(Object.keys(imagesList).length), (i) => {
										return (
											<div
												key={i}
												className={cx(
													style.progressPoint,
													currentImage === i + 1 &&
														style.activeProgressPoint
												)}
											/>
										);
									})}
								</div>
							</div>
							<div
								className={cx(
									style.navigationButton,
									style.navRight,
									currentImage < Object.keys(imagesList).length && style.navActive
								)}
								onClick={() => slide('right')}
							>
								<ArrowIcon />
							</div>
						</div>
					</div>
				</ConstrainedBox>
				{!!isPresaleDateNotExpired && (
					<div className={style.timer}>
						<Timer
							title={
								<>
									Pre sale starts in<span>Febuary 27, 2:00 PM EST</span>
								</>
							}
							deadlineDate={PRESALE_DATE}
							theme={'default'}
							onClick={onTimerClickHandler}
							isReminderVisible={false}
						/>
					</div>
				)}
			</div>
		</section>
	);
});
