import React from 'react';
import cx from 'classnames';
import style from 'components/pages/main/MainPreSale/EggPresentation/EggPresentation.module.scss';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import egg from 'static/images/MainPage/preSaleEggPresentation/egg_1.png';
import dragon_1 from 'static/images/MainPage/preSaleEggPresentation/dragon_1.png';
import dragon_2 from 'static/images/MainPage/preSaleEggPresentation/dragon_2.png';
import dragon_3 from 'static/images/MainPage/preSaleEggPresentation/dragon_3.png';
import step_1 from 'static/images/MainPage/preSaleEggPresentation/egg-presentation-step1.svg';
import step_2 from 'static/images/MainPage/preSaleEggPresentation/egg-presentation-step2.svg';
import dotsBG from 'static/backgrounds/egg-presentation-dots-bg.svg';

export const EggPresentation: React.FC = () => {
	return (
		<section style={{ backgroundImage: `url(${dotsBG})` }} className={style.section}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.textWrapper}>
					<div className={style.textContent}>
						<div className={style.stepWrapper}>
							<div
								className={style.stepImg}
								style={{ backgroundImage: `url(${step_1})` }}
							/>
							<h3 className={cx(style.title, 'sky-font-color')}>Egg</h3>
						</div>
						<p className={cx(style.description, 'body-semi-large-font')}>
							An Egg is the first attribute in the CryptoDragons Metaverse from it a
							firstborn will hatch. All of the eggs are unique with their genetic
							combinations and are generated using AI algorithms.
						</p>
					</div>
					<div className={style.textContent}>
						<div className={style.stepWrapper}>
							<div
								className={style.stepImg}
								style={{ backgroundImage: `url(${step_2})` }}
							/>
							<h3 className={cx(style.title, 'sky-font-color')}>Dragon</h3>
						</div>
						<p className={cx(style.description, 'body-semi-large-font')}>
							An Egg hatches a Firstborn Dragon on December 25th. The Firstborns will
							always differ from other Dragons with their unique DNA, and the platform
							will give special airdrops to their owners.
						</p>
					</div>
				</div>
				<figure className={style.imageContent}>
					<img className={style.egg} src={egg} alt="Egg" />
					<div className={style.planet} />
					<img
						className={style.orangeDragon}
						id="parallax-dragon-1"
						src={dragon_1}
						alt="Blue Dragon"
					/>
					<img
						className={style.lightBlueDragon}
						id="parallax-dragon-2"
						src={dragon_2}
						alt="Light blue Dragon"
					/>
					<img
						className={style.blueDragon}
						id="parallax-dragon-3"
						src={dragon_3}
						alt="Orange Dragon"
					/>
				</figure>
			</ConstrainedBox>
		</section>
	);
};
