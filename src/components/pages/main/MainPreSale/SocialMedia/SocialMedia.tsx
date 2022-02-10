import React, { useState, useRef, useEffect } from 'react';

import cx from 'classnames';
import style from 'components/pages/main/MainPreSale/SocialMedia/SocialMedia.module.scss';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { Button } from 'components/common/buttons/Button/Button';
import { isMobileOrTabletWidth, isMobileWidth } from 'utils/responsive';
//import { Logo } from 'components/common/Logo/Logo';
//import { Button } from 'components/common/buttons/Button/Button';
//import { controller } from 'controllers/RootController';
//const { openTwitterModal } = controller.home;
import { ReactComponent as MetaIcon } from 'static/icons/Socials/media/meta.svg';
import { ReactComponent as TwitterIcon } from 'static/icons/Socials/media/twitter.svg';
import { ReactComponent as RedditIcon } from 'static/icons/Socials/media/reddit.svg';
import calendar from 'static/icons/Socials/calendar.png';
//import arrow from 'static/icons/Socials/Arrow.svg';
//import AvatarHexagon from './components/Avatar-hexagon.png';
// import BG from './components/BG.png';
// import BGActive from './components/BGActive.png';
// import BGTablet from './components/BGTablet.png';
// import BGMobileActive from './components/BGMobileActive.png';
// import BGMobile from './components/BGMobile.png';
//import AvatarRound from './components/Avatar-round.png';
import RedditMiniIcon from './components/reddit-mini-icon.svg';
import ShieldMiniIcon from './components/shield-mini-icon.svg';
// import { MobileSlider } from 'components/common/MobileSlider/MobileSlider';
//import { TWITTER_LINK } from 'constants/socials';
// import AvatarRound from './components/Avatar-round.svg';
// import AvatarHexagon from './components/Avatar-hexagon.svg';
import { TWITTER_LINK } from 'constants/socials';
import { map, range, throttle } from 'lodash';
import { ReactComponent as ArrowIcon } from 'static/icons/ArrowRight.svg';

// const cardCount = 3;
const pointsCount = 3;
// const cardPercentWidth = 1;

const articles: any = {
	twitter:
		'https://twitter.com/TwitterBlue/status/1484226494708662273?s=20&t=ROiSN2dBFP3ETNE6vCJ8fg',
	meta: 'https://cointelegraph.com/news/meta-reportedly-plans-to-integrate-nfts-on-facebook-and-instagram-profiles',
	reddit: 'https://techcrunch.com/2022/01/26/reddit-tests-allowing-users-to-set-any-nft-as-their-profile-picture-similar-to-twitter/amp/?guccounter=1',
};

export const SocialMedia: React.FC = () => {
	const [onMobile, setOnMobile] = useState(isMobileWidth());
	const sliderElement = useRef<HTMLDivElement>(null);
	const sliderContentWrapper = useRef<HTMLDivElement>(null);
	// const slideContentWidth = 1032;

	const [currentActivePoint, setCurrentActivePoint] = useState(0);
	const [currentScrollLeft, setCurrentScrollLeft] = useState(0);

	const slide = (side: 'left' | 'right') => {
		if (!sliderElement?.current) return;
		const currentScroll = sliderElement.current.scrollLeft;
		const scrollWidth = isMobileWidth() ? 1032 / 3 : 1032 / 6;
		const newScroll =
			side === 'right' ? currentScroll + scrollWidth : currentScroll - scrollWidth;
		sliderElement.current.scrollTo({
			top: 0,
			left: newScroll,
			behavior: 'smooth',
		});
		// throttledSetCurrentActivePoint(side === 'left' ? currentActivePoint - 1 : currentActivePoint + 1, newScroll);
	};

	const throttledSetCurrentActivePoint = throttle((activePoint: number, scrollLeft) => {
		setCurrentActivePoint(activePoint);
		setCurrentScrollLeft(scrollLeft);
	}, 100);

	const onScroll = (e: any) => {
		const scrollLeft = e.target?.scrollLeft;
		// console.log(scrollLeft)
		// if (scrollLeft > 328) {
		// 	console.log('pre')
		// 	e.stopPropagation();
		// 	e.preventDefault();
		// }
		const scrollableWidth = isMobileWidth() ? 1032 / 3 : 1032 / 6;
		// const percent = (scrollLeft / scrollableWidth) * 100;
		// const pointPercent = 100 / pointsCount;
		// const currentActivePoint = Math.floor(percent / pointPercent);

		// console.log(scrollableWidth, scrollLeft, currentActivePoint)
		let activePoint = 0;
		if (scrollableWidth === scrollLeft) {
			activePoint = 1;
		}
		if (scrollableWidth < scrollLeft) {
			activePoint = 2;
		}
		if (scrollableWidth > scrollLeft) {
			activePoint = 0;
		}
		throttledSetCurrentActivePoint(activePoint, scrollLeft);
	};

	// useEffect(() => {
	// 	const handleResize = () => {
	// 		setOnMobile(isMobileWidth());
	// 		if (onMobile) {
	// 		}
	// 		//console.log(isMobileWidth())
	// 	};

	// 	window.addEventListener('resize', handleResize);
	// 	if (!(sliderElement?.current && sliderContentWrapper?.current)) return;
	// 	const wrapperWidth = sliderContentWrapper.current.getBoundingClientRect().width;
	// 	const cardWidth = wrapperWidth * cardPercentWidth;
	// 	const cardContentWidth = cardWidth * cardCount;
	// 	slideContentWidth.current = cardContentWidth;

	// 	sliderElement?.current.addEventListener('scroll', (e: any) => {
	// 		const scrollLeft = e.target?.scrollLeft;
	// 		const scrollableWidth =
	// 			cardContentWidth -
	// 			(sliderElement as any)?.current.getBoundingClientRect().width +
	// 			24 * cardCount;
	// 		const percent = (scrollLeft / scrollableWidth) * 100;
	// 		const pointPercent = 100 / pointsCount;
	// 		const currentActivePoint = Math.floor(percent / pointPercent);
	// 		throttledSetCurrentActivePoint(
	// 			clamp(currentActivePoint, 0, pointsCount - 1),
	// 			scrollLeft
	// 		);
	// 	});
	// }, []);

	useEffect(() => {
		const handleResize = () => {
			setOnMobile(isMobileWidth());
			if (onMobile) {
			}
			//console.log(isMobileWidth())
		};

		window.addEventListener('resize', handleResize);
	});

	const TwitterCard: React.FC = () => (
		<MediaCard classNames={cx(style.twitter)} type={'twitter'}>
			<div className={style.mediaCard__socialWindow}>
				<div className={style.backgroundPicture} />
				{/* <picture className={style.backgroundPicture}>
					<source srcSet={BGMobile} media="(max-width: 1279px)" />
					<source srcSet={BGMobile} media="(max-width: 767px)" />
					<img src={BG} alt={'Meta Identity'} />
				</picture> */}
				{/* <img src={AvatarHexagon} alt={'Meta Identity'} className={style.avatar} /> */}
				<div className={style.avatar} />
				<div className={style.content}>
					<a
						className={style.follow}
						href={TWITTER_LINK}
						target={'_blank'}
						rel="noreferrer"
					>
						Follow
					</a>

					<div className={style.bio}>
						<p className={style.accountTitle}>CaseyNFT</p>
						<p className={style.greyText}>@сasey_nft</p>
						<p className={style.cardDescription}>
							<span>NFT Art Collector & Enthusiast</span>
						</p>
						<p className={style.description}>
							<img
								src={calendar}
								alt={''}
								className={style.calendar}
								width={17}
								height={17}
							/>
							<span className={style.date}>Joined December 2021</span>
						</p>
					</div>
				</div>
			</div>
			<TwitterIcon className={style.mediaCard__socialIcon} />
			<h1
				className={cx(
					style.title,
					'headline-semi-large-font',
					style.mediaCard__socialTitle
				)}
			>
				Twitter
			</h1>
		</MediaCard>
	);

	const MetaCard: React.FC = () => (
		<MediaCard classNames={cx(style.meta)} type={'meta'}>
			<div className={style.mediaCard__socialWindow}>
				{/* <picture className={cx(style.backgroundPicture, style.activeBackground)}>
					<source srcSet={BGMobileActive} media="(max-width: 1279px)" />
					<source srcSet={BGMobileActive} media="(max-width: 767px)" />
					<img src={BGActive} alt={'Meta Identity'} />
				</picture> */}
				<div className={style.backgroundPicture} />
				<div className={style.avatar} />

				{/* <img src={AvatarRound} alt={'Meta Identity'} className={style.avatar} /> */}
				<div className={style.content}>
					<div className={style.bio}>
						<p className={style.accountTitle}>CaseyNFT</p>
						<p className={style.cardDescription}>
							<span>NFT Art Collector & Enthusiast</span>
						</p>
						<div className={style.buttonWrapper}>
							<button className={cx(style.mediaButton, style.mediaButton__add)}>
								<p>Add Friend</p>
							</button>
							<button className={cx(style.mediaButton, style.mediaButton__message)}>
								<p>Message</p>
							</button>
						</div>
					</div>
				</div>
			</div>
			<MetaIcon className={style.mediaCard__socialIcon} />
			<h1
				className={cx(
					style.title,
					'headline-semi-large-font',
					style.mediaCard__socialTitle
				)}
			>
				Meta
			</h1>
		</MediaCard>
	);

	const RedditCard: React.FC = () => (
		<MediaCard classNames={cx(style.reddit)} type={'reddit'}>
			<div className={style.mediaCard__socialWindow}>
				{/* <picture className={style.backgroundPicture}>
					<source srcSet={BGMobile} media="(max-width: 1279px)" />
					<source srcSet={BGMobile} media="(max-width: 767px)" />
					<img src={BG} alt={'Meta Identity'} />
				</picture> */}
				<div className={style.backgroundPicture} />
				<div className={style.avatar} />

				{/* <img src={AvatarRound} alt={'Meta Identity'} className={style.avatar} /> */}
				<div className={style.content}>
					<div className={style.bio}>
						<div className={style.titleWrapper}>
							<p className={style.accountTitle}>CaseyNFT</p>
							<img
								src={RedditMiniIcon}
								alt={'Meta Identity'}
								className={style.icon}
							/>
							<img
								src={ShieldMiniIcon}
								alt={'Meta Identity'}
								className={style.icon}
							/>
						</div>

						<div className={style.buttonWrapper}>
							<button className={cx(style.mediaButton, style.mediaButton__upload)}>
								<p>Upload Your NFT</p>
							</button>
						</div>
					</div>
				</div>
			</div>
			<RedditIcon className={style.mediaCard__socialIcon} />
			<h1
				className={cx(
					style.title,
					'headline-semi-large-font',
					style.mediaCard__socialTitle
				)}
			>
				Reddit
			</h1>
		</MediaCard>
	);

	return (
		<section className={style.section}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.wrapper}>
					<div className={style.titleBlock}>
						<h1 className={cx(style.title, 'headline-semi-large-font')}>
							Use your Novatar as аn nft Profile Pic on social media
						</h1>

						<p className={cx('body-font-20', style.description)}>
							Social Media Giants actively integrate NFTs as avatars. Use your Novatar
							as an NFT profile pic.
						</p>
					</div>
				</div>
			</ConstrainedBox>
			<div className={style.novatarList}>
				<div className={style.sliderList} ref={sliderElement} onScroll={onScroll}>
					<ConstrainedBox boxClass={style.box}>
						<div className={style.wrapper}>
							<div className={style.mediaCard__container} ref={sliderContentWrapper}>
								<TwitterCard />
								<MetaCard />
								<RedditCard />
							</div>
						</div>
					</ConstrainedBox>
				</div>
			</div>
			{!!isMobileOrTabletWidth() && (
				<ConstrainedBox>
					<div className={style.navigationWrapper}>
						<div
							className={cx(
								style.navigationButton,
								style.navLeft,
								currentScrollLeft > 0 && style.navActive
							)}
							onClick={() => slide('left')}
						>
							<ArrowIcon />
						</div>
						<div className={style.progressBar}>
							{map(range(pointsCount), (i) => {
								return (
									<div
										key={i}
										className={cx(
											style.progressPoint,
											currentActivePoint === i && style.activeProgressPoint
										)}
									/>
								);
							})}
						</div>
						<div
							className={cx(
								style.navigationButton,
								style.navRight,
								currentActivePoint < pointsCount - 1 && style.navActive
							)}
							onClick={() => slide('right')}
						>
							<ArrowIcon />
						</div>
					</div>
				</ConstrainedBox>
			)}
		</section>
	);
};

const MediaCard: React.FC<{ classNames?: string[] | string; type: string }> = ({
	children,
	classNames = '',
	type,
}) => {
	return (
		<div className={cx(style.mediaCard__wrapper, classNames)}>
			{children}
			<a
				className={style.mediaCard__buttonWrapper}
				href={articles[type]}
				target={'_blank'}
				rel="noreferrer"
			>
				<Button
					buttonType="transparent"
					size="small"
					disabled={false}
					onClick={() => ''}
					isLoading={false}
					heightToWidth={isMobileWidth() ? 'default' : 'default'}
					width={isMobileWidth() ? 248 : 168}
					height={48}
				>
					<span>View the Article</span>
				</Button>
			</a>
		</div>
	);
};
