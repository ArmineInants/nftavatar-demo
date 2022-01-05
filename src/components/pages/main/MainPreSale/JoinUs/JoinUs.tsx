import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/JoinUs/JoinUs.module.scss';

import block from './components/join.png';
import blockTablet from './components/join-tablet.png';
import blockMob from './components/join-mobile.png';
import border from './components/Box.svg';
import borderTablet from './components/Box-tablet.svg';
import borderMob from './components/Box-mob.svg';
import { ReactComponent as Discord } from 'static/icons/Socials/white/discord.svg';
import { ReactComponent as Twitter } from 'static/icons/Socials/white/twitter.svg';
// import { ReactComponent as Box } from 'static/images/Box.svg';
// import { ReactComponent as Box } from './components/Block.svg';
// import box from 'static/images/Box.svg';

// import { ReactComponent as TwitterIoon } from 'static/icons/Socials/dark/twitter.svg';

// import { langService } from 'services/LangService';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { Button } from 'components/common/buttons/Button/Button';
import { isMobileWidth } from 'utils/responsive';
import { DISCORD_LINK, TWITTER_LINK } from 'constants/socials';

export const JoinUs: React.FC = () => {
	return (
		<section className={style.section}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.wrapper}>
					<div className={style.content}>
						{/* <img src={border} alt="join the Novatar community" className={style.avatarBox} /> */}
						<picture className={style.borderPicture}>
							<source srcSet={borderMob} media="(max-width: 767px)" />
							<source srcSet={borderTablet} media="(max-width: 1279px)" />
							<img
								src={border}
								alt="join the Novatar community"
								className={style.avatarBox}
							/>
						</picture>
						<picture className={style.imgPicture}>
							<source srcSet={blockMob} media="(max-width: 767px)" />
							<source srcSet={blockTablet} media="(max-width: 1279px)" />
							<img
								src={block}
								alt="join the Novatar community"
								className={style.avatarImg}
								loading={'lazy'}
							/>
						</picture>
						{/* <img className={style.wrapBox} src={box} alt={''} /> */}
						{/* <div className={style.blockLeft}>
							<picture>
								<source srcSet={avatar} media="(min-width: 768px)" />
								<img src={avatar} alt="reservation" className={style.avatar} />
							</picture>
						</div> */}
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
											widht={isMobileWidth() ? 248 : 168}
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
											widht={isMobileWidth() ? 248 : 168}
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
