import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/HowItWorks/HowItWorks.module.scss';

import Image from 'components/common/Image';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';

import womanDesktop from './components/woman_desktop.png';
import womanDesktop2x from './components/woman_desktop@2x.png';
import womanDesktopWebp from './components/woman_desktop.webp';
import womanDesktopWebp2x from './components/woman_desktop@2x.webp';

import womanMobile from './components/woman_mobile.png';
import womanMobile2x from './components/woman_mobile@2x.png';
import womanMobileWebp from './components/woman_mobile.webp';
import womanMobileWebp2x from './components/woman_mobile@2x.webp';

import womanTablet from './components/doctor-tablet.png';
import womanTabletWebp from './components/doctor_tablet.webp';


export const HowItWorks: React.FC = () => {
	return (
		<section className={style.section} id={'how-it-works-section'}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.wrapper} id={'how-it-works'}>
					<div className={style.leftBlock}>
						<h1 className={cx(style.title, 'headline-semi-large-font')}>
							How it works
						</h1>
						<div className={style.blocks}>
							<div className={style.block} id={'how-it-works-1'}>
								<div className={style.number}>1</div>
								<div className={style.textBlock}>
									<h4>GET Your Novatar</h4>
									<p className={'body-font-20'}>
										Buy your Novatar to gain a unique passing ticket into
										virtual life.
									</p>
									<p className={cx(style.secondP, 'body-font-20')}>
										All 25K Novatars are newborn babies that are unique with
										different facial features, expressions and race.
									</p>
								</div>
							</div>
							<div className={style.block} id={'how-it-works-2'}>
								<div className={style.number}>2</div>
								<div className={style.textBlock}>
									<h4>Grow up</h4>
									<p className={'body-font-20'}>
										Here on Novatar you are given the supernatural power to
										choose on either becoming an adult or staying a baby. The
										“aging” button will be available on the website 30 days
										after minting.
									</p>
								</div>
							</div>
							<div className={style.block} id={'how-it-works-3'}>
								<div className={style.number}>3</div>
								<div className={style.textBlock}>
									<h4>BECOME an adult</h4>
									<p className={'body-font-20'}>
										If you decided to age your Novatar into an adult, you can
										now enjoy its exceptional genetic development. Eventually,
										the choice is only yours and you still have the option to
										leave your Novatar as a baby.
									</p>
								</div>
							</div>
						</div>
					</div>
					<div className={style.rightBlock}>
						<Image
							alt="woman Novatar"
							className={style.avatar}

							mobile={womanMobile}
							mobile2x={womanMobile2x}
							mobileWebp={womanMobileWebp}
							mobileWebp2x={womanMobileWebp2x}

							tablet={womanTablet}
							tabletWebp={womanTabletWebp}

							desktop={womanDesktop}
							desktop2x={womanDesktop2x}
							desktopWebp={womanDesktopWebp}
							desktopWebp2x={womanDesktopWebp2x}
						/>
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
};
