import React from 'react';
import cx from 'classnames';

import { SectionCommonWrapper } from 'components/pages/main/MainCommon/SectionCommonWrapper/SectionCommonWrapper';
import { GradientText } from 'components/common/GradientText/GradientText';
import { Button } from 'components/common/buttons/Button/Button';
import { controller } from 'controllers/RootController';
import gradientSvg from 'static/icons/MainPage/about-gradient.svg';
import styles from 'components/pages/main/MainCommon/About/About.module.scss';

import aboutPng from 'static/images/MainPage/about/about.png';
import aboutPng2x from 'static/images/MainPage/about/about@2x.png';
import aboutWebp from 'static/images/MainPage/about/about.webp';
import aboutWebp2x from 'static/images/MainPage/about/about@2x.webp';
import aboutMobilePng from 'static/images/MainPage/about/about-mobile.png';
import aboutMobilePng2x from 'static/images/MainPage/about/about-mobile@2x.png';
import aboutMobileWebp from 'static/images/MainPage/about/about-mobile.webp';
import aboutMobileWebp2x from 'static/images/MainPage/about/about-mobile@2x.webp';

import heartBtnRight from 'static/images/MainPage/about/aboutBtnHeartRight.svg';
import heartBtnLeft from 'static/images/MainPage/about/aboutBtnHeartLeft.svg';

import { langService } from 'services/LangService';

export const About: React.FC = () => {
	return (
		<SectionCommonWrapper
			title={langService.getTranslationByPath('landing', 'about', 'title')}
			wrapperClass={styles['about__row']}
			paddingTop={243}
			titleTop={146}
			id={'parallax-home-3'}
		>
			<div className={styles['about__content']}>
				<h3
					className={cx(
						styles['about__subtitle'],
						'headline-medium-font',
						'primary-font-color'
					)}
				>
					{langService.getTranslationReactNode(
						(path) => path('landing', 'about', 'header'),
						(t) =>
							t(
								<>
									<br />
									<GradientText svg={gradientSvg} svgClass={styles['about__svg']}>
										{langService.getTranslationByPath(
											'landing',
											'about',
											'headerInner'
										)}
									</GradientText>
								</>
							)
					)}
				</h3>
				<p className={cx(styles['about__desc'], 'body-semi-large-font', 'moon-font-color')}>
					{langService.getTranslationByPath('landing', 'about', 'description')}
				</p>
				<div className={cx('hidden-mobile', styles['about__button'])}>
					<Button
						buttonType="void"
						size="large"
						fontSize="large"
						onClick={() => controller.gameStartHandler()}
						icon
						elevation
						fullWidth
					>
						{langService.getTranslationByPath('common', 'startEarning')}
					</Button>
				</div>
			</div>
			<div className={styles['about__image']}>
				<picture>
					<source
						srcSet={`${aboutWebp} 1x, ${aboutWebp2x} 2x`}
						type="image/webp"
						media="(min-width: 600px)"
					/>
					<source
						srcSet={`${aboutPng} 1x, ${aboutPng2x} 2x`}
						media="(min-width: 600px)"
					/>
					<source
						srcSet={`${aboutMobileWebp} 1x, ${aboutMobileWebp2x} 2x`}
						type="image/webp"
					/>
					<img
						src={aboutMobilePng}
						srcSet={`${aboutMobilePng2x} 2x`}
						alt="Actions with dragons"
					/>
				</picture>
				<div className={styles['about__image__element1']}>
					<img src={heartBtnRight} alt="" loading="lazy" />
				</div>
				<div className={styles['about__image__element2']}>
					<img src={heartBtnLeft} alt="" loading="lazy" />
				</div>
				<div className={styles['about__image__element3']}>
					<img src={heartBtnRight} alt="" loading="lazy" />
				</div>
			</div>
			<div className={cx('show-mobile', styles['about__button'])}>
				<Button
					buttonType="void"
					size="large"
					fontSize="large"
					onClick={() => controller.gameStartHandler()}
					icon
					elevation
					fullWidth
				>
					{langService.getTranslationByPath('common', 'startEarning')}
				</Button>
			</div>
		</SectionCommonWrapper>
	);
};
