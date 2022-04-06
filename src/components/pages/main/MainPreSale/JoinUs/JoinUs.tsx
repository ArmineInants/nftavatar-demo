import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/JoinUs/JoinUs.module.scss';

import border from './components/Box.svg';
import borderTablet from './components/Box-tablet.svg';
import borderMob from './components/Box-mob.svg';
import { ReactComponent as Discord } from 'static/icons/Socials/white/discord.svg';
import { ReactComponent as Twitter } from 'static/icons/Socials/white/twitter-white.svg';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { Button } from 'components/common/buttons/Button/Button';
import Image from 'components/common/Image';
import { isMobileWidth } from 'utils/responsive';
import { DISCORD_LINK, TWITTER_LINK } from 'constants/socials';


import manDesktop from './components/man_desktop.png';
import manDesktop2x from './components/man_desktop@2x.png';
import manDesktopWebp from './components/man_desktop.webp';
import manDesktopWebp2x from './components/man_desktop@2x.webp';

import joinTablet from './components/join-tablet.png';
import joinTabletWebp from './components/join-tablet.webp';
import joinMobile from './components/join-mobile.png';

export const JoinUs: React.FC = () => {
	return (
		<section className={style.section}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.wrapper}>
					<div className={style.content}>
						<picture className={style.borderPicture}>
							<source srcSet={borderMob} media="(max-width: 767px)" />
							<source srcSet={borderTablet} media="(max-width: 1279px)" />
							<img
								src={border}
								alt="join the Novatar community"
								className={style.avatarBox}
							/>
						</picture>
						<Image
							alt="join the Novatar community"
							className={style.avatarImg}
							classNamePicture={style.imgPicture}

							mobile={joinMobile}
							mobileWebp={joinMobile}

							tablet={joinTablet}
							tabletWebp={joinTabletWebp}

							desktop={manDesktop}
							desktop2x={manDesktop2x}
							desktopWebp={manDesktopWebp}
							desktopWebp2x={manDesktopWebp2x}
						/>
						<div className={style.blockRight}>
							<div>
								<p className={'body-font-18'}>JOIN THE COMMUNITY</p>
								<h1 className={cx(style.title, 'headline-semi-large-font')}>
									Don’t miss out on all the action here
								</h1>
								<div className={style.socials}>
									<a
										href={TWITTER_LINK}
										target={'_blank'}
										className={style.social}
										rel="noreferrer"
									>
										<Button
											buttonType="transparent"
											size="small"
											disabled={false}
											onClick={() => ''}
											isLoading={false}
											heightToWidth={isMobileWidth() ? 'default' : 'high'}
											width={isMobileWidth() ? 248 : 168}
											height={64}
										>
											<Twitter />
											<span>Twitter</span>
										</Button>
									</a>
									<a
										href={DISCORD_LINK}
										target={'_blank'}
										className={style.social}
										rel="noreferrer"
									>
										<Button
											buttonType="transparent"
											size="small"
											disabled={false}
											onClick={() => ''}
											isLoading={false}
											heightToWidth={isMobileWidth() ? 'default' : 'high'}
											width={isMobileWidth() ? 248 : 168}
											height={64}
										>
											<Discord />
											<span>Discord</span>
										</Button>
									</a>
								</div>
							</div>
						</div>
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
};
