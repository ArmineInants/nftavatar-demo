import React from 'react';
import Lottie from 'react-lottie-player';
import cx from 'classnames';

import { SectionCommonWrapper } from 'components/pages/main/MainCommon/SectionCommonWrapper/SectionCommonWrapper';
import { GradientText } from 'components/common/GradientText/GradientText';
import gradientSvg from 'static/icons/MainPage/one-step-gradient.svg';
import styles from 'components/pages/main/MainCommon/PumpUp/PumpUp.module.scss';

import pumpUpPng from 'static/images/MainPage/pump-up/pump-up.png';
import pumpUpPng2x from 'static/images/MainPage/pump-up/pump-up@2x.png';
import pumpUpWebp from 'static/images/MainPage/pump-up/pump-up.webp';
import pumpUpWebp2x from 'static/images/MainPage/pump-up/pump-up@2x.webp';
import pumpUpMobilePng from 'static/images/MainPage/pump-up/pump-up-mobile.png';
import pumpUpMobilePng2x from 'static/images/MainPage/pump-up/pump-up-mobile@2x.png';
import pumpUpMobileWebp from 'static/images/MainPage/pump-up/pump-up-mobile.webp';
import pumpUpMobileWebp2x from 'static/images/MainPage/pump-up/pump-up-mobile@2x.webp';
import arrow from 'static/lottie/dragons_arrowLine.json';
import { langService } from 'services/LangService';

export const PumpUp: React.FC = () => {
	return (
		<SectionCommonWrapper
			title={langService.getTranslationByPath('landing', 'pumpUp', 'title')}
			wrapperClass={styles['pump-up__row']}
			paddingTop={114}
			titleTop={35}
			id={'parallax-home-4'}
		>
			<div className={styles['pump-up__image']}>
				<picture>
					<source
						srcSet={`${pumpUpWebp} 1x, ${pumpUpWebp2x} 2x`}
						type="image/webp"
						media="(min-width: 600px)"
					/>
					<source
						srcSet={`${pumpUpPng} 1x, ${pumpUpPng2x} 2x`}
						media="(min-width: 600px)"
					/>
					<source
						srcSet={`${pumpUpMobileWebp} 1x, ${pumpUpMobileWebp2x} 2x`}
						type="image/webp"
					/>
					<img
						src={pumpUpMobilePng}
						srcSet={`${pumpUpMobilePng2x} 2x`}
						alt="Breed Dragon illustration"
					/>
					<div className={styles['pump-up__image__arrow']}>
						<Lottie loop animationData={arrow} play />
					</div>
				</picture>
			</div>
			<div className={styles['pump-up__content']}>
				<h3
					className={cx(
						styles['pump-up__subtitle'],
						'headline-medium-font',
						'primary-font-color'
					)}
				>
					{langService.getTranslationReactNode(
						(path) => path('landing', 'pumpUp', 'header'),
						(t) =>
							t(
								<GradientText svg={gradientSvg} svgClass={styles['pump-up__svg']}>
									{langService.getTranslationByPath(
										'landing',
										'pumpUp',
										'headerInner'
									)}
								</GradientText>
							)
					)}
				</h3>
				<p className={cx('body-semi-large-font', 'moon-font-color')}>
					{langService.getTranslationByPath('landing', 'pumpUp', 'description')}
				</p>
			</div>
		</SectionCommonWrapper>
	);
};
