import React, { useEffect, useState } from 'react';

import cx from 'classnames';
import style from 'components/pages/main/MainPreSale/SocialMedia/SocialMedia.module.scss';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { Button } from 'components/common/buttons/Button/Button';
import { isMobileWidth } from 'utils/responsive';
//import { Logo } from 'components/common/Logo/Logo';
//import { Button } from 'components/common/buttons/Button/Button';
//import { controller } from 'controllers/RootController';
//const { openTwitterModal } = controller.home;
import { ReactComponent as MetaIcon } from 'static/icons/Socials/media/meta.svg';
import { ReactComponent as TwitterIcon } from 'static/icons/Socials/media/twitter.svg';
import { ReactComponent as RedditIcon } from 'static/icons/Socials/media/reddit.svg';
import calendar from 'static/icons/Socials/calendar.png';
//import arrow from 'static/icons/Socials/Arrow.svg';
import AvatarHexagon from './components/Avatar-hexagon.png';
import BG from './components/BG.png';
import BGActive from './components/BGActive.png';
import BGTablet from './components/BGTablet.png';
import BGMobileActive from './components/BGMobileActive.png';
import BGMobile from './components/BGMobile.png';
import AvatarRound from './components/Avatar-round.png';
import RedditMiniIcon from './components/reddit-mini-icon.svg';
import ShieldMiniIcon from './components/shield-mini-icon.svg';
import { MobileSlider } from 'components/pages/main/MainPreSale/SocialMedia/MobileSlider';

export const SocialMedia: React.FC = () => {
	const [onMobile, setOnMobile] = useState(isMobileWidth());
	
	useEffect(() => {

		const handleResize = () => {
			
			setOnMobile(isMobileWidth())
			if (onMobile) {}
			//console.log(isMobileWidth())
		}
		
		window.addEventListener('resize', handleResize)
	});

	const TwitterCard: React.FC = () => (
		<MediaCard classNames={cx(style.twitter)}>
			<div className={style.mediaCard__socialWindow}>
				<picture className={style.backgroundPicture}>
					<source srcSet={BGMobile} media="(max-width: 767px)" />
					<source srcSet={BGTablet} media="(max-width: 1279px)" />
					
					<img src={BG} alt={'Meta Identity'} />
				</picture>
				<img
					src={AvatarHexagon}
					alt={'Meta Identity'}
					className={style.avatar}
				/>
				<div className={style.content}>
					<a
						className={style.follow}
						href={''}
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
							<span className={style.date}>
								
								Joined December 2021
							</span>
						</p>
					</div>
				</div>
			</div>
			<TwitterIcon className={style.mediaCard__socialIcon} />
			<h1 className={cx(style.title, 'headline-semi-large-font', style.mediaCard__socialTitle)}>Twitter</h1>
		</MediaCard>
	)

	const MetaCard: React.FC = () => (
		<MediaCard classNames={cx(style.meta)}>
			<div className={style.mediaCard__socialWindow}>
				<picture className={cx(style.backgroundPicture, style.activeBackground)}>
					<source srcSet={BGMobileActive} media="(max-width: 1279px)" />
					<source srcSet={BGMobileActive} media="(max-width: 767px)" />
					<img src={BGActive} alt={'Meta Identity'} />
				</picture>
				
				<img
					src={AvatarRound}
					alt={'Meta Identity'}
					className={style.avatar}
				/>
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
			<h1 className={cx(style.title, 'headline-semi-large-font', style.mediaCard__socialTitle)}>Meta</h1>
		</MediaCard>
	)

const RedditCard: React.FC = () => (
	<MediaCard classNames={cx(style.reddit)}>
		<div className={style.mediaCard__socialWindow}>
			<picture className={style.backgroundPicture}>
				<source srcSet={BGMobile} media="(max-width: 1279px)" />
				<source srcSet={BGMobile} media="(max-width: 767px)" />
				<img src={BG} alt={'Meta Identity'} />
			</picture>

			<img
					src={AvatarRound}
					alt={'Meta Identity'}
					className={style.avatar}
			/>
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
		<h1 className={cx(style.title, 'headline-semi-large-font', style.mediaCard__socialTitle)}>Reddit</h1>
	</MediaCard>
	)


	return (
		<section className={style.section}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.wrapper}>
					<div className={style.titleBlock}>
						<h1 className={cx(style.title, 'headline-semi-large-font')}>
							Use your Novatar as аn nft Profile Pic on social media
						</h1>

						<p className={cx('body-font-20', style.description)}>
							Social Media Giants actively integrate "NFT as an avatar" functionality.
							Use your Novatar as a profile pic NFT.
						</p>
					</div>
					{
						//ADD SLIDER:
						//!onMobile ? (
						true ? (
						<div className={style.mediaCard__container}>
							<TwitterCard />
							<MetaCard />
							<RedditCard />
						</div> 
						) : (
						
						<div className={style.mediaCard__container}>
							<MobileSlider>
								<TwitterCard />
								<MetaCard />
								<RedditCard />
							</MobileSlider>
						</div> 

						
						)

					}
					
				</div>
			</ConstrainedBox>
		</section>
	);
};

const MediaCard: React.FC<{classNames?: string[]|string}> = ({ children, classNames='' }) => {
	return (
		<div className={cx(style.mediaCard__wrapper, classNames)}>
			{children}
			<div className={style.mediaCard__buttonWrapper}>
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
			</div>
		</div>
	);
};
