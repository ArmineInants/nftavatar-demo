import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/HowItWorks/HowItWorks.module.scss';

import block from './components/doctor.png';
import blockMob from './components/doctor-mob.png';
// import blockTablet from './components/white-block-tablet.png';
// import blockMobile from './components/white-block-mobile.png';
// import eclipse from 'static/images/MainPage/pre-sale-eclipse/eclipse-round.svg';

// import { langService } from 'services/LangService';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';

export const HowItWorks: React.FC = () => {
	return (
		<section className={style.section} id={'how-it-works'}>
			<ConstrainedBox boxClass={style.box}>
				{/* <img src={eclipse} alt={''} className={style.eclipse} /> */}
				<div className={style.wrapper}>
					<div className={style.leftBlock}>
						<h1 className={cx(style.title, 'headline-semi-large-font')}>
							How it works
						</h1>
						<div className={style.blocks}>
							<div className={style.block}>
								<div className={style.number} id={'how-it-works-1'}>
									1
								</div>
								<div className={style.textBlock}>
									<h4>Find Your Novatar</h4>
									<p className={'body-font-20'}>
										Choose the baby avatar that you think is a great match to
										represent your identity in virtual reality. When you are
										certain, it's time to buy it to gain your unique passing
										ticket into virtual life.
									</p>
									<p className={cx(style.secondP, 'body-font-20')}>
										All the <span>25K Novatars</span> are newborn babies. All of
										them are unique, with different facial features and
										expressions, race, and color.
									</p>
								</div>
							</div>
							<div className={style.block}>
								<div className={style.number} id={'how-it-works-2'}>
									2
								</div>
								<div className={style.textBlock}>
									<h4>Growing up</h4>
									<p className={'body-font-20'}>
										Here on Novatar you are given the supernatural power to
										choose on either becoming an adult or being a baby forever.
										You have 30 days to decide. The corresponding “aging” button
										will be available on the website.
									</p>
								</div>
							</div>
							<div className={style.block}>
								<div className={style.number} id={'how-it-works-3'}>
									3
								</div>
								<div className={style.textBlock}>
									<h4>Get an adult</h4>
									<p className={'body-font-20'}>
										If you decided to age your Novatar into a mature adult, you
										can now enjoy its exceptional genetic development.
										Eventually, the choice is only yours and you still have the
										option to leave your Novatar as a baby.
									</p>
								</div>
							</div>
						</div>
					</div>
					<div className={style.rightBlock}>
						<picture>
							<source srcSet={blockMob} media="(max-width: 767px)" />
							<source srcSet={block} media="(max-width: 1279px)" />
							<img
								src={block}
								alt="woman Novatar"
								className={style.avatar}
								loading={'lazy'}
							/>
						</picture>
					</div>
					{/* <picture className={style.block}>
						<source srcSet={blockMobile} media="(max-width: 767px)" />
						<source srcSet={blockTablet} media="(max-width: 1279px)" />
						<img src={block} alt="reservation" className={style.avatarBox} loading={'lazy'} />
					</picture>
					<h1 className={style.title}>How it works</h1>
					<p>
						When you choose a digital identity for yourself, it’s quite logical, that you need to start from the beginning - find a baby avatar which you think resembles yourself. All the 25K Novatars are newborn babies. All of them are unique, with different facial features and expressions, race, and color. The mechanics on the blockchain work in a way that the owner has a choice to either age its avatar into an adult or leave it as a newborn baby. In case of choosing the baby avatar to mature, it transforms into an adult avatar, keeping some of the genes, which were present at the start and developing new ones as well.
					</p> */}
				</div>
			</ConstrainedBox>
		</section>
	);
};
