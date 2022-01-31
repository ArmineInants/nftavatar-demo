import React from 'react';
import cx from 'classnames';

import { SectionCommonWrapper } from 'components/pages/main/MainCommon/SectionCommonWrapper/SectionCommonWrapper';
import { GradientText } from 'components/common/GradientText/GradientText';
import { Button } from 'components/common/buttons/Button/Button';
import { controller } from 'controllers/RootController';
import gradientSvg from 'static/icons/MainPage/makes-money-gradient.svg';
import styles from 'components/pages/main/MainCommon/MakesMoney/MakesMoney.module.scss';

import makesMoneyPng from 'static/images/MainPage/dragon-cards/dragon-cards.png';
import makesMoneyPng2x from 'static/images/MainPage/dragon-cards/dragon-cards@2x.png';
import makesMoneyWebp from 'static/images/MainPage/dragon-cards/dragon-cards.webp';
import makesMoneyWebp2x from 'static/images/MainPage/dragon-cards/dragon-cards@2x.webp';
import makesMoneyMobilePng from 'static/images/MainPage/dragon-cards/dragon-cards-mobile.png';
import makesMoneyMobilePng2x from 'static/images/MainPage/dragon-cards/dragon-cards-mobile@2x.png';
import makesMoneyMobileWebp from 'static/images/MainPage/dragon-cards/dragon-cards-mobile.webp';
import makesMoneyMobileWebp2x from 'static/images/MainPage/dragon-cards/dragon-cards-mobile@2x.webp';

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
import { langService } from 'services/LangService';

export const MakesMoney: React.FC = () => {
	return (
		<SectionCommonWrapper
			title={langService.getTranslationByPath('landing', 'makeMoney', 'title')}
			wrapperClass={styles['makes-money__row']}
			paddingTop={154}
			titleTop={98}
			id={'parallax-home-1'}
		>
			<div className={styles['makes-money__content']}>
				<h3
					className={cx(
						styles['makes-money__subtitle'],
						'headline-medium-font',
						'primary-font-color'
					)}
				>
					{langService.getTranslationReactNode(
						(path) => path('landing', 'makeMoney', 'header'),
						(t) =>
							t(
								<>
									<br />
									<GradientText
										svg={gradientSvg}
										svgClass={styles['makes-money__svg']}
									>
										{langService.getTranslationByPath(
											'landing',
											'makeMoney',
											'headerInner'
										)}
									</GradientText>
								</>
							)
					)}
				</h3>
				<p
					className={cx(
						styles['makes-money__desc'],
						'body-semi-large-font',
						'moon-font-color'
					)}
				>
					{langService.getTranslationByPath('landing', 'makeMoney', 'description')}
				</p>
				<div className={cx('hidden-mobile', styles['makes-money__button'])}>
					<Button
						buttonType="void"
						size="large"
						fontSize="large"
						onClick={() => controller.gameStartHandler()}
						icon
						elevation
						fullWidth
					>
						{langService.getTranslationByPath('landing', 'makeMoney', 'action')}
					</Button>
				</div>
			</div>
			<div className={styles['makes-money__image']}>
				<picture>
					<source
						srcSet={`${makesMoneyWebp} 1x, ${makesMoneyWebp2x} 2x`}
						type="image/webp"
						media="(min-width: 600px)"
					/>
					<source
						srcSet={`${makesMoneyPng} 1x, ${makesMoneyPng2x} 2x`}
						media="(min-width: 600px)"
					/>
					<source
						srcSet={`${makesMoneyMobileWebp} 1x, ${makesMoneyMobileWebp2x} 2x`}
						type="image/webp"
					/>
					<img
						src={makesMoneyMobilePng}
						srcSet={`${makesMoneyMobilePng2x} 2x`}
						alt="Breed dragon illustration"
					/>
				</picture>
				<div className={styles['makes-money__image__element1']}>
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
				<div className={styles['makes-money__image__element2']}>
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
				<div className={styles['makes-money__image__element3']}>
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
			</div>
			<div className={cx('show-mobile', styles['makes-money__button'])}>
				<Button
					buttonType="void"
					size="large"
					fontSize="large"
					onClick={() => controller.gameStartHandler()}
					icon
					elevation
					fullWidth
				>
					{langService.getTranslationByPath('landing', 'makeMoney', 'action')}
				</Button>
			</div>
		</SectionCommonWrapper>
	);
};
