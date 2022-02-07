import React from 'react';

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
import AvatarRound from './components/Avatar-round.png';

export const SocialMedia: React.FC = () => {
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

					<div className={style.mediaCard__container}>
						<MediaCard>
							<div className={cx(style.mediaCard__socialWindow, style.twitter)}>
								<picture className={style.backgroundPicture}>
									<img src={BG} alt={'Meta Identity'} />
								</picture>
								<div className={style.mediaCard__content}>
									<a
										className={style.follow}
										href={''}
										target={'_blank'}
										rel="noreferrer"
									>
										Follow
									</a>
									<img
										src={AvatarHexagon}
										alt={'Meta Identity'}
										className={style.avatar}
									/>
									<p className={style.mediaCard__title}>CaseyNFT</p>
									<p className={style.greyText}>@сasey_nft</p>
									<p className={style.cardDescription}>
										<span>NFT Art Collector & Enthusiast</span>
									</p>
									<p className={style.description}>
										<span className={style.date}>
											<img
												src={calendar}
												alt={''}
												className={style.calendar}
												width={17}
												height={17}
											/>
											Joined December 2021
										</span>
									</p>
								</div>
							</div>

							<TwitterIcon className={style.mediaCard__socialIcon} />
							<h1 className={cx(style.title, 'headline-semi-large-font')}>Twitter</h1>
						</MediaCard>
						<MediaCard>
							<div className={cx(style.mediaCard__socialWindow, style.meta)}>
								<picture className={style.backgroundPicture}>
									<img src={BG} alt={'Meta Identity'} />
								</picture>
								<div className={style.mediaCard__content}>
									<img
										src={AvatarRound}
										alt={'Meta Identity'}
										className={style.avatar}
									/>
									<p className={style.mediaCard__title}>CaseyNFT</p>
									<p className={style.greyText}>@сasey_nft</p>
									<p className={style.cardDescription}>
										<span>NFT Art Collector & Enthusiast</span>
									</p>
									<p className={style.description}>
										<span className={style.date}>
											<img
												src={calendar}
												alt={''}
												className={style.calendar}
												width={17}
												height={17}
											/>
											Joined December 2021
										</span>
									</p>
								</div>
							</div>

							<MetaIcon className={style.mediaCard__socialIcon} />
							<h1 className={cx(style.title, 'headline-semi-large-font')}>Meta</h1>
						</MediaCard>
						<MediaCard>
							<div className={cx(style.mediaCard__socialWindow, style.reddit)}>
								<picture className={style.backgroundPicture}>
									<img src={BG} alt={'Meta Identity'} />
								</picture>
								<div className={style.mediaCard__content}>
									<img
										src={AvatarRound}
										alt={'Meta Identity'}
										className={style.avatar}
									/>
								</div>
							</div>

							<RedditIcon className={style.mediaCard__socialIcon} />
							<h1 className={cx(style.title, 'headline-semi-large-font')}>Reddit</h1>
						</MediaCard>
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
};

const MediaCard: React.FC = ({ children }) => {
	return (
		<div className={style.mediaCard__wrapper}>
			{children}
			<div className={style.mediaCard__buttonWrapper}>
				<Button
					buttonType="transparent"
					size="small"
					disabled={false}
					onClick={() => ''}
					isLoading={false}
					heightToWidth={isMobileWidth() ? 'default' : 'default'}
					widht={isMobileWidth() ? 248 : 168}
					height={48}
				>
					<span>View the Article</span>
				</Button>
			</div>
		</div>
	);
};
