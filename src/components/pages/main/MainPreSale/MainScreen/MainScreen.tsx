import React, { useState } from 'react';
import cx from 'classnames';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import style from 'components/pages/main/MainPreSale/MainScreen/MainScreen.module.scss';
// import playVideoSvg from 'static/icons/MainPage/preSaleMainScreen/play-video.svg';
// import rightAvatar from 'static/images/MainPage/preSaleMainScreen/right-avatar.png';
// import rightAvatarTablet from 'static/images/MainPage/preSaleMainScreen/right-avatar.png';
// import leftAvatar from 'static/images/MainPage/preSaleMainScreen/left-avatar.png';
import avatars from 'static/images/MainPage/evolution2.png';
// import avatarsMob from 'static/images/MainPage/evolution-mob.png';
// import leftAvatarTablet from 'static/images/MainPage/preSaleMainScreen/left-avatar.png';
// import rightAvatarMobile from 'static/images/MainPage/preSaleMainScreen/right-dragon-mobile.png';
// import rightAvatarWebp from 'static/images/MainPage/preSaleMainScreen/right-dragon.webp';
// import outlineSvg from 'static/icons/MainPage/preSaleMainScreen/outline.svg';
// import { GradientText } from 'components/common/GradientText/GradientText';
import { Button } from 'components/common/buttons/Button/Button';
// import { BlurredFigure } from 'components/common/BlurredFigure/BlurredFigure';
// import { langService } from 'services/LangService';
//import { DISCORD_LINK } from 'constants/socials';
// import { ERoute } from 'enum/route';
import { ReactComponent as DiscordIcon } from 'static/icons/Socials/white/discord.svg';
import { ReactComponent as TwitterIcon } from 'static/icons/Socials/white/twitter.svg';
import { observer } from 'mobx-react-lite';
// import { Button } from 'components/common/buttons/Button/Button';
// import { RightArrowIcon } from 'components/common/icons/RightArrowIcon';
// import { viewportScrollTo } from 'utils/viewport';
// import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { DISCORD_LINK } from 'constants/socials';
import { TWITTER_LINK } from 'constants/socials';
import { ReactComponent as ArrowIcon } from 'static/icons/ArrowRight.svg';
import { map, range } from 'lodash';
import { mainVideoPath } from 'constants/static';
// import { viewportScrollTo } from 'utils/viewport';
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

	// const { isPresaleDateNotExpired } = controller.home;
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
								baby to adult
							</span>
							<span>EVOLUTION</span>
						</h1>
						<p className={'body-font-20'}>
							A limited collection of 25k NFT avatars which can age from a baby to an
							adult
						</p>
						<div className={style.buttonWrapper}>
							<a
								href={DISCORD_LINK}
								target={'_blank'}
								rel="noreferrer"
								id={'join discord'}
							>
								<Button
									// buttonType="void"
									size="small"
									disabled={false}
									onClick={() => ''}
									isLoading={false}
									widht={361}
									height={64}
									// brackets
								>
									<>
										<DiscordIcon className={style.btnIcon} />
										<span>Join OUR discord</span>
									</>
								</Button>
							</a>
						</div>
						<a
							href={TWITTER_LINK}
							target={'_blank'}
							rel="noreferrer"
							className={cx(style.twitterWrapper, 'body-font-16')}
						>
							{/* <DiscorBracket className={style['bracket-left']} /> */}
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
								{/* <span>
									<TwitterIcon />
									Follow us on Twitter
								</span> */}
								<>
									<TwitterIcon className={style.btnIcon} />
									<span>Follow us on Twitter</span>
								</>
							</Button>
							{/* <span>
								<TwitterIcon />
								Follow us on Twitter
							</span> */}
							{/* <DiscorBracket className={style['bracket-right']} /> */}
						</a>
					</div>
					<div>
						<div className={style.avatarsContainer}>
							{/* <picture>
								<source srcSet={avatarsMob} media="(min-width: 767px)" />
								<img src={avatars} className={style.avatarWrapper} alt="babyAndWoman" />
							</picture> */}
							{currentImage === 1 ? (
								<img
									src={(imagesList as any)[currentImage] as string}
									className={style.avatarWrapper}
									alt="baby and woman Novatars"
								/>
							) : (
								<video
									autoPlay
									muted={true}
									loop
									controls={false}
									preload="auto"
									poster="https://pin.it/5fZHwwX"
									playsInline
									// disablePictureInPicture
								>
									<source src={mainVideoPath + '#t=0.1'} type="video/mp4" />
								</video>
							)}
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
			</div>
		</section>
	);
});
