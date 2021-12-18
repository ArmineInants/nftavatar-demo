import React from 'react';
import cx from 'classnames';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import style from 'components/pages/main/MainPreSale/MainScreen/MainScreen.module.scss';
// import playVideoSvg from 'static/icons/MainPage/preSaleMainScreen/play-video.svg';
import rightAvatar from 'static/images/MainPage/preSaleMainScreen/right-avatar.png';
// import leftAvatarMobile from 'static/images/MainPage/preSaleMainScreen/left-dragon-mobile.png';
// import soldOut5sec from 'static/images/MainPage/preSaleMainScreen/sold_out_in5sec.png';
// import soldOut from 'static/images/MainPage/preSaleMainScreen/sold_out.png';
// import stageEgg from 'static/images/MainPage/preSaleMainScreen/stage_egg.png';
// import leftAvatarWebp from 'static/images/MainPage/preSaleMainScreen/left-dragon.webp';
import leftAvatar from 'static/images/MainPage/preSaleMainScreen/left-avatar.png';
import avatars from 'static/images/MainPage/preSaleMainScreen/avatars.png';
// import rightAvatarMobile from 'static/images/MainPage/preSaleMainScreen/right-dragon-mobile.png';
// import rightAvatarWebp from 'static/images/MainPage/preSaleMainScreen/right-dragon.webp';
// import outlineSvg from 'static/icons/MainPage/preSaleMainScreen/outline.svg';
// import { GradientText } from 'components/common/GradientText/GradientText';
import { Button } from 'components/common/buttons/Button/Button';
// import { langService } from 'services/LangService';
//import { DISCORD_LINK } from 'constants/socials';
// import { ERoute } from 'enum/route';
import { ReactComponent as DiscordIcon } from 'static/icons/Socials/white/discord.svg';
import { observer } from 'mobx-react-lite';
// import { Button } from 'components/common/buttons/Button/Button';
// import { RightArrowIcon } from 'components/common/icons/RightArrowIcon';
// import { viewportScrollTo } from 'utils/viewport';
// import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { DISCORD_LINK } from 'constants/socials';
import { viewportScrollTo } from 'utils/viewport';
import eclipse from 'static/images/MainPage/pre-sale-eclipse/eclipse-round.svg';
import { isMobileOrTabletWidth } from 'utils/responsive';
import bracket from './bracket.svg';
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

export const MainScreen: React.FC = observer(() => {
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

	const onButtonClickHandler = () => {
		viewportScrollTo('avatar-reservation');
	};

	return (
		<section className={style.mainScreen}>
			{/* <div className={style.eclipse} />  */}
			<img src={eclipse} alt={''} className={style.eclipse1} />
			<img src={eclipse} alt={''} className={style.eclipse2} />
			{/* <div className={style.gatesBG} /> */}
			<div className={style.sectionInner}>
				<ConstrainedBox boxClass={style.box}>
					<div className={style.avatarsContainer}>
						{
							isMobileOrTabletWidth() ? (
								<img src={avatars} className={style.avatarWrapper} alt="babyAndMen" />
							) : (
								<>
									<div className={cx(style.avatarWrapper, style.leftAvatar)}>
										<picture>
											{/* <source
									srcSet={`${leftAvatarMobile} 1x`}
									type="image/png"
									media="(max-width: 767px)"
								/> */}
											<img src={leftAvatar} alt="baby" />
										</picture>
										{/* <Eclipse className={style.eclipse} /> */}
									</div>
									<div className={cx(style.avatarWrapper, style.rightAvatar)}>
										<picture>
											{/* <source
									srcSet={`${rightAvatarMobile} 1x`}
									type="image/png"
									media="(max-width: 767px)"
								/> */}
											<img src={rightAvatar} alt="child" />
										</picture>
									</div>
								</>
							)
						}
					</div>
					<div className={style.center}>
						<h1 className={cx(style.title, 'headline-large-font')}>Your new meta identity</h1>
						<p className={'body-font-20'}>
							A collection of 25,000 Novatars ready to represent you in the virtual life
						</p>
						<div className={style.buttonWrapper}>
							<Button
								// buttonType="void"
								size="small"
								disabled={false}
								onClick={onButtonClickHandler}
								isLoading={false}
								widht={264}
								height={64}
								brackets
							>
								Stage 1 reservation
							</Button>
						</div>
						<a href={DISCORD_LINK} target={'_blank'} rel="noreferrer" className={cx(style.discordWrapper, 'body-font-16')}>
							<img src={bracket} alt={''} className={style['discordWrapper__bracket-left']} />
							<DiscordIcon />
							<span>Join the discord community</span>
							<img src={bracket} alt={''} className={style['discordWrapper__bracket-right']} />
						</a>
					</div>
				</ConstrainedBox>
			</div>
		</section>
	);
});
