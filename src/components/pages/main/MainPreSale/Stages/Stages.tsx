import React from 'react';
import cx from 'classnames';
import { GradientText } from 'components/common/GradientText/GradientText';
import { StageLine } from 'components/pages/main/MainPreSale/Stages/StageLine/StageLine';
import gradient1Svg from 'static/icons/MainPage/egg-sales-gradient-1.svg';
import styles from 'components/pages/main/MainPreSale/Stages/Stages.module.scss';
// import { Timer } from '../MainScreen/Timer/Timer';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';

export const Stages: React.FC = () => {
	return (
		<section className={styles.section} id={'presale-stages'}>
			<ConstrainedBox>
				<div className={styles.headerWrap}>
					<div className={styles.header}>
						<h2 className={cx(styles.title, 'headline-medium-font', 'sky-font-color')}>
							<GradientText
								svg={gradient1Svg}
								svgClass={styles.gradientSvg}
								variant="default"
							>
								Egg reserve
							</GradientText>{' '}
							in
							{/* <GradientText
								svg={gradient2Svg}
								wrapperClass="show-mobile"
								svgClass={styles.gradientSvg}
								variant="default"
							>
								Egg reserve
							</GradientText>{' '} */}
							<br /> several stages
						</h2>
						<p className={cx(styles.subtitle, 'body-semi-large-font')}>
							We have developed reservation so there are no gas wars. Reserving an egg
							today, means you already own it.
						</p>
					</div>
					{/*<div className={styles.timerWrap}>
						<Timer theme={'bigBobble'} onClick={() => viewportScrollTo('main-wait-list') } />
					</div>*/}
				</div>
			</ConstrainedBox>
			<div className={styles.box}>
				<div className={styles.innerBox}>
					<div className={styles.content}>
						<StageLine />
					</div>
				</div>
			</div>
		</section>
	);
};
