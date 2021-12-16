import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/JoinUs/JoinUs.module.scss';

import avatar from './components/avatar.png';
import { ReactComponent as Discord } from 'static/icons/Socials/white/discord.svg';
import { ReactComponent as Twitter } from 'static/icons/Socials/white/twitter.svg';
// import { ReactComponent as Box } from 'static/images/Box.svg';
import { ReactComponent as Box } from './components/Block.svg';
// import box from 'static/images/Box.svg';

// import { ReactComponent as TwitterIoon } from 'static/icons/Socials/dark/twitter.svg';

// import { langService } from 'services/LangService';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { Button } from 'components/common/buttons/Button/Button';
import { isMobileWidth } from 'utils/responsive';

export const JoinUs: React.FC = () => {
	return (
		<section className={style.section}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.wrapper}>
					<div className={style.content}>
						<Box className={style.wrapBox} />
						{/* <img className={style.wrapBox} src={box} alt={''} /> */}
						<div className={style.blockLeft}>
							<picture>
								<source srcSet={avatar} media="(min-width: 768px)" />
								<img src={avatar} alt="reservation" className={style.avatar} />
							</picture>
						</div>
						<div className={style.blockRight}>
							<p className={'body-font-18'}>JOIN THE COMMUNITY</p>
							<h1 className={cx(style.title, 'headline-semi-large-font')}>
								Don’t miss out on all the action here
							</h1>
							<div className={style.socials}>
								<a
									href={''}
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
								<a
									href={''}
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
							</div>
						</div>
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
};
