import React from 'react';
import cx from 'classnames';

import { GradientText } from 'components/common/GradientText/GradientText';
import { Button } from 'components/common/buttons/Button/Button';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import gradientSvg from 'static/icons/MainPage/earn-together-gradient.svg';
import arrowSvg from 'static/icons/MainPage/earn-together-arrow.svg';
import styles from 'components/pages/main/MainAuth/EarnTogether/EarnTogether.module.scss';

import dragonCardsPng from 'static/images/MainPage/dragon-cards/dragon-cards.png';
import dragonCardsPng2x from 'static/images/MainPage/dragon-cards/dragon-cards@2x.png';
import dragonCardsWebp from 'static/images/MainPage/dragon-cards/dragon-cards.webp';
import dragonCardsWebp2x from 'static/images/MainPage/dragon-cards/dragon-cards@2x.webp';
import dragonCardsMobilePng from 'static/images/MainPage/dragon-cards/dragon-cards-mobile.png';
import dragonCardsMobilePng2x from 'static/images/MainPage/dragon-cards/dragon-cards-mobile@2x.png';
import dragonCardsMobileWebp from 'static/images/MainPage/dragon-cards/dragon-cards-mobile.webp';
import dragonCardsMobileWebp2x from 'static/images/MainPage/dragon-cards/dragon-cards-mobile@2x.webp';

import element1Png from 'static/images/MainPage/dragon-cards/element1/dragon-cards-element1.png';
import element1Png2x from 'static/images/MainPage/dragon-cards/element1/dragon-cards-element1@2x.png';
import element1Webp from 'static/images/MainPage/dragon-cards/element1/dragon-cards-element1.webp';
import element1Webp2x from 'static/images/MainPage/dragon-cards/element1/dragon-cards-element1@2x.webp';
import element1MobilePng from 'static/images/MainPage/dragon-cards/element1/dragon-cards-element1-mobile.png';
import element1MobilePng2x from 'static/images/MainPage/dragon-cards/element1/dragon-cards-element1-mobile@2x.png';
import element1MobileWebp from 'static/images/MainPage/dragon-cards/element1/dragon-cards-element1-mobile.webp';
import element1MobileWebp2x from 'static/images/MainPage/dragon-cards/element1/dragon-cards-element1-mobile@2x.webp';

import element2Png from 'static/images/MainPage/dragon-cards/element2/dragon-cards-element2.png';
import element2Png2x from 'static/images/MainPage/dragon-cards/element2/dragon-cards-element2@2x.png';
import element2Webp from 'static/images/MainPage/dragon-cards/element2/dragon-cards-element2.webp';
import element2Webp2x from 'static/images/MainPage/dragon-cards/element2/dragon-cards-element2@2x.webp';
import element2MobilePng from 'static/images/MainPage/dragon-cards/element2/dragon-cards-element2-mobile.png';
import element2MobilePng2x from 'static/images/MainPage/dragon-cards/element2/dragon-cards-element2-mobile@2x.png';
import element2MobileWebp from 'static/images/MainPage/dragon-cards/element2/dragon-cards-element2-mobile.webp';
import element2MobileWebp2x from 'static/images/MainPage/dragon-cards/element2/dragon-cards-element2-mobile@2x.webp';

import element3Png from 'static/images/MainPage/dragon-cards/element3/dragon-cards-element3.png';
import element3Png2x from 'static/images/MainPage/dragon-cards/element3/dragon-cards-element3@2x.png';
import element3Webp from 'static/images/MainPage/dragon-cards/element3/dragon-cards-element3.webp';
import element3Webp2x from 'static/images/MainPage/dragon-cards/element3/dragon-cards-element3@2x.webp';
import element3MobilePng from 'static/images/MainPage/dragon-cards/element3/dragon-cards-element3-mobile.png';
import element3MobilePng2x from 'static/images/MainPage/dragon-cards/element3/dragon-cards-element3-mobile@2x.png';
import element3MobileWebp from 'static/images/MainPage/dragon-cards/element3/dragon-cards-element3-mobile.webp';
import element3MobileWebp2x from 'static/images/MainPage/dragon-cards/element3/dragon-cards-element3-mobile@2x.webp';
import { ERoute } from 'enum/route';
import { langService } from 'services/LangService';
import { WrapperPlaceholder } from 'components/utils/WrapperPlaceholder/WrapperPlaceholder';
import { desktop, mobile, tablet } from 'constants/CSS';

export const EarnTogether: React.FC = () => {
	return (
		<ConstrainedBox>
			<div className={styles['earn__row']}>
				<div className={styles['earn__content']}>
					<h3
						className={cx(
							styles['earn__subtitle'],
							'headline-semi-large-font',
							'primary-font-color'
						)}
					>
						{langService.getTranslationReactNode(
							(path) => path('landing', 'earnTogether', 'header'),
							(t) =>
								t(
									<>
										<GradientText
											svg={gradientSvg}
											svgClass={styles['earn__svg']}
										>
											{langService.getTranslationByPath(
												'landing',
												'earnTogether',
												'headerInner'
											)}
										</GradientText>
										<br />
									</>
								)
						)}
						<img className={styles['earn__arrow']} src={arrowSvg} alt="" />
					</h3>
					<p
						className={cx(
							styles['earn__desc'],
							'body-semi-large-font',
							'moon-font-color'
						)}
					>
						{langService.getTranslationByPath('landing', 'earnTogether', 'description')}
					</p>
					<div className={cx('hidden-mobile', styles['earn__button'])}>
						<Button
							buttonType="void"
							size="large"
							fontSize="large"
							to={ERoute.Marketplace}
							icon
							elevation
							fullWidth
						>
							{langService.getTranslationByPath('common', 'goMarket')}
						</Button>
					</div>
				</div>
				<div className={styles['earn__image']}>
					<WrapperPlaceholder
						defaultValues={{ minWidth: 559, minHeight: 600 }}
						breakpoints={[
							{
								breakpoint: desktop,
								minWidth: 559,
								minHeight: 600,
							},
							{
								breakpoint: tablet,
								minWidth: '100%',
								minHeight: '100%',
							},
							{
								breakpoint: mobile,
								minWidth: 'auto',
								minHeight: 600,
							},
							{
								breakpoint: 600,
								minWidth: 'auto',
								minHeight: 386,
							},
							{
								breakpoint: 380,
								minWidth: 'auto',
								minHeight: 325,
							},
						]}
					>
						<picture>
							<source
								srcSet={`${dragonCardsWebp} 1x, ${dragonCardsWebp2x} 2x`}
								type="image/webp"
								media="(min-width: 600px)"
							/>
							<source
								srcSet={`${dragonCardsPng} 1x, ${dragonCardsPng2x} 2x`}
								media="(min-width: 600px)"
							/>
							<source
								srcSet={`${dragonCardsMobileWebp} 1x, ${dragonCardsMobileWebp2x} 2x`}
								type="image/webp"
							/>
							<img
								src={dragonCardsMobilePng}
								srcSet={`${dragonCardsMobilePng2x} 2x`}
								alt="Earn together illustration"
							/>
						</picture>
						<div className={styles['earn__image__element1']}>
							<picture>
								<source
									srcSet={`${element1Webp} 1x, ${element1Webp2x} 2x`}
									type="image/webp"
									media="(min-width: 600px)"
								/>
								<source
									srcSet={`${element1Png} 1x, ${element1Png2x} 2x`}
									media="(min-width: 600px)"
								/>
								<source
									srcSet={`${element1MobileWebp} 1x, ${element1MobileWebp2x} 2x`}
									type="image/webp"
								/>
								<img
									src={element1MobilePng}
									srcSet={`${element1MobilePng2x} 2x`}
									alt="Actions with dragons"
								/>
							</picture>
						</div>
						<div className={styles['earn__image__element2']}>
							<picture>
								<source
									srcSet={`${element2Webp} 1x, ${element2Webp2x} 2x`}
									type="image/webp"
									media="(min-width: 600px)"
								/>
								<source
									srcSet={`${element2Png} 1x, ${element2Png2x} 2x`}
									media="(min-width: 600px)"
								/>
								<source
									srcSet={`${element2MobileWebp} 1x, ${element2MobileWebp2x} 2x`}
									type="image/webp"
								/>
								<img
									src={element2MobilePng}
									srcSet={`${element2MobilePng2x} 2x`}
									alt="Actions with dragons"
								/>
							</picture>
						</div>
						<div className={styles['earn__image__element3']}>
							<picture>
								<source
									srcSet={`${element3Webp} 1x, ${element3Webp2x} 2x`}
									type="image/webp"
									media="(min-width: 600px)"
								/>
								<source
									srcSet={`${element3Png} 1x, ${element3Png2x} 2x`}
									media="(min-width: 600px)"
								/>
								<source
									srcSet={`${element3MobileWebp} 1x, ${element3MobileWebp2x} 2x`}
									type="image/webp"
								/>
								<img
									src={element3MobilePng}
									srcSet={`${element3MobilePng2x} 2x`}
									alt="Actions with dragons"
								/>
							</picture>
						</div>
					</WrapperPlaceholder>
				</div>
				<div className={cx('show-mobile', styles['earn__button'])}>
					<Button
						buttonType="void"
						size="large"
						fontSize="large"
						to={ERoute.Marketplace}
						icon
						elevation
						fullWidth
					>
						{langService.getTranslationByPath('common', 'goMarket')}
					</Button>
				</div>
			</div>
		</ConstrainedBox>
	);
};
