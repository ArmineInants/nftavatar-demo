import React from 'react';
import cx from 'classnames';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { GradientText } from 'components/common/GradientText/GradientText';
import { Calculator } from 'components/pages/main/MainPreSale/EarningCalculator/Calculator/Calculator';
import gradientSvg from 'static/icons/MainPage/earning-gradient.svg';
import ethIconSvg from 'static/icons/MainPage/calculator/calculator-eth-on-arrow.png';
import arrowSvg from 'static/icons/MainPage/calculator/calculator-eth-directly-arrow.png';
import arrowMobileSvg from 'static/icons/MainPage/calculator/calculator-eth-directly-arrow-mobile.png';
import calculatorSharesMarkerSvg from 'static/icons/MainPage/calculator/calculator-shares-marker.svg';
import styles from 'components/pages/main/MainPreSale/EarningCalculator/EarningCalculator.module.scss';

import calculatorDragonPng from 'static/images/MainPage/calculator/calculator-dragon-web.png';
import calculatorDragonPng2x from 'static/images/MainPage/calculator/calc-drago-optimized.png';

import { langService } from 'services/LangService';
// import calculatorDragonWebp from 'static/images/MainPage/calculator/calculator-dragon.webp';
// import calculatorDragonWebp2x from 'static/images/MainPage/calculator/calculator-dragon@2x.webp';

export const EarningCalculator: React.FC = () => {
	return (
		<React.Fragment>
			<section className={styles.section}>
				<ConstrainedBox boxClass={styles.sectionBox}>
					<h2 className={cx(styles.title, 'sky-font-color')}>
						{langService.getTranslationByPath(
							'preSale',
							'MainPage',
							'earningCalculator',
							'title1'
						)}
						<br />{' '}
						<GradientText
							svg={gradientSvg}
							svgClass={styles.gradientSvg}
							variant="default"
						>
							{langService.getTranslationByPath(
								'preSale',
								'MainPage',
								'earningCalculator',
								'title2'
							)}
						</GradientText>
					</h2>
					<div className={styles.content}>
						<div className={styles.calculatorWrapper}>
							<Calculator />
							<h3 className={cx(styles.calculatorCaption, 'sky-font-color')}>
								{langService.getTranslationByPath(
									'preSale',
									'MainPage',
									'earningCalculator',
									'caption1'
								)}{' '}
								<GradientText
									svg={calculatorSharesMarkerSvg}
									svgClass={styles.captionMarkerSvg}
									variant="default"
								>
									{langService.getTranslationByPath(
										'preSale',
										'MainPage',
										'earningCalculator',
										'caption2'
									)}
								</GradientText>{' '}
								{langService.getTranslationByPath(
									'preSale',
									'MainPage',
									'earningCalculator',
									'caption3'
								)}
							</h3>
						</div>
						<div className={styles.image}>
							<div className={styles.dragon}>
								<picture>
									<source
										srcSet={`${calculatorDragonPng2x} 2x`}
										media="(min-width: 768px)"
									/>
									<source src={calculatorDragonPng} media="(max-width: 767px)" />
									<img
										src={calculatorDragonPng2x}
										alt="White dragon"
										loading={'lazy'}
									/>
								</picture>
							</div>

							<div className={styles.ethIcon}>
								<picture>
									<img src={ethIconSvg} alt="" />
								</picture>
							</div>

							<div className={styles.ethArrow}>
								<picture>
									<source srcSet={arrowSvg} media="(min-width: 768px)" />
									<img src={arrowMobileSvg} alt="" />
								</picture>
							</div>
						</div>
					</div>
				</ConstrainedBox>
			</section>
			{/* <div className={styles.eclipse} /> */}
		</React.Fragment>
	);
};
