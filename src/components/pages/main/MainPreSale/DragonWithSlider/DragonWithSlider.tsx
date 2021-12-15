import React, { useState } from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/DragonWithSlider/DragonWithSlider.module.scss';

import dragonShadow from 'static/images/MainPage/dragon-slider/dragonShadow.svg';
import gradientSlider from 'static/images/MainPage/dragon-slider/gradient_slider.svg';
import gradientSliderMob from 'static/images/MainPage/dragon-slider/gradient_slider_mob.svg';
import gradientSliderTablet from 'static/images/MainPage/dragon-slider/gradient_slider_tablet.png';
import legendaryMark from 'static/images/MainPage/dragon-slider/legendary_mark.svg';
import dragon15 from 'static/images/MainPage/dragon-slider/dragon15.png';
import dragon16 from 'static/images/MainPage/dragon-slider/dragon16.png';
import dragon17 from 'static/images/MainPage/dragon-slider/dragon17.png';
import dragon18 from 'static/images/MainPage/dragon-slider/dragon18.png';
import dragon19 from 'static/images/MainPage/dragon-slider/dragon19.png';
import dragon20 from 'static/images/MainPage/dragon-slider/dragon20.png';
import dragon21 from 'static/images/MainPage/dragon-slider/dragon21.png';
import dragon22 from 'static/images/MainPage/dragon-slider/dragon22.png';
import dragon23 from 'static/images/MainPage/dragon-slider/dragon23.png';
import dragon24 from 'static/images/MainPage/dragon-slider/dragon24.png';
import dragon25 from 'static/images/MainPage/dragon-slider/dragon25.png';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import gradientSvg from 'static/icons/MainPage/dragon_slider_gradient.svg';
import { EDragonType } from 'interfaces/Dragon';
import { dragonTypeLabel } from 'constants/dragon';
import { langService } from 'services/LangService';
// import { ReactComponent as InfoIcon } from 'static/icons/InfoIcon.svg';
import { isMobileWidth, isMobileOrTabletWidth } from 'utils/responsive';
import { Button } from 'components/common/buttons/Button/Button';
import { controller } from 'controllers/RootController';
import { ERoute } from 'enum/route';
// import { elementInViewport } from 'utils/viewport';

const dragonImages: { [key: number]: string } = {
	15: dragon15,
	16: dragon16,
	17: dragon17,
	18: dragon18,
	19: dragon19,
	20: dragon20,
	21: dragon21,
	22: dragon22,
	23: dragon23,
	24: dragon24,
	25: dragon25,
};

const gensConfig = {
	[EDragonType.Common]: {
		text: langService.getTranslationByPath(
			'preSale',
			'MainPage',
			'Slider',
			'description',
			'common'
		),
		color: '#D9D9D9',
		bg: 'radial-gradient(32.53% 38.91% at 50% 50%, #104B6C 0%, #111351 100%)',
		bgTab: 'radial-gradient(38% 22% at 66% 50%, #104B6C 0%, #111351 88%)',
		bgMob: 'radial-gradient(64.62% 24.33% at 50% 41%, #104B6C 0%, #111351 100%)',
		tooltipColor: '#6A6B70',
		tooltipBg: '#E4E4E4',
	},
	[EDragonType.Rare]: {
		text: langService.getTranslationByPath(
			'preSale',
			'MainPage',
			'Slider',
			'description',
			'rare'
		),
		color: '#1DA1F2',
		bg: 'radial-gradient(32.53% 38.91% at 50% 50%, #1DA1F2 0%, #111351 100%)',
		bgTab: 'radial-gradient(38% 22% at 66% 50%, #1DA1F2 0%, #111351 88%)',
		bgMob: 'radial-gradient(64.62% 24.33% at 50% 41%, #1DA1F2 0%, #111351 100%)',
		tooltipColor: '#ffffff',
		tooltipBg: '#1DA1F2',
	},
	[EDragonType.Epic]: {
		text: langService.getTranslationByPath(
			'preSale',
			'MainPage',
			'Slider',
			'description',
			'epic'
		),
		color: '#7742EE',
		bg: 'radial-gradient(32.53% 38.91% at 50% 50%, #7742EE 0%, #111351 100%)',
		bgTab: 'radial-gradient(38% 22% at 66% 50%, #7742EE 0%, #111351 88%)',
		bgMob: 'radial-gradient(64.62% 24.33% at 50% 41%, #7742EE 0%, #111351 100%)',
		tooltipColor: '#ffffff',
		tooltipBg: '#7742EE',
	},
	[EDragonType.Legendary]: {
		text: langService.getTranslationByPath(
			'preSale',
			'MainPage',
			'Slider',
			'description',
			'legendary'
		),
		color: '#FA6900',
		bg: 'radial-gradient(32.53% 38.91% at 50% 50%, #FA6900 0%, #111351 100%)',
		bgTab: 'radial-gradient(38% 22% at 66% 50%, #FA6900 0%, #111351 88%)',
		bgMob: 'radial-gradient(64.62% 24.33% at 50% 41%, #FA6900 0%, #111351 100%)',
		tooltipColor: '#ffffff',
		tooltipBg: '#FA6900',
	},
};

const INTERVALS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, ...Object.keys(dragonImages)];

export const DragonWithSlider: React.FC = () => {
	const [gensCount, setGentCount] = useState(Number(INTERVALS[14]));
	const [isGensCountChanged, setGentCountChanged] = useState(false);
	const [isLegendaryPrev, setLegendaryPrev] = useState(false);
	// const [isSliderVisible, setSliderVisible] = useState(false);

	// const detectSliderVisible = () => {
	// 	if (isSliderVisible) {
	// 		return;
	// 	}
	// 	const slider = document.getElementById('dragonSlider');
	// 	if (slider && elementInViewport(slider)) {
	// 		setSliderVisible(true);
	// 	}
	// };

	const type: EDragonType = getTypeFromGensCount(gensCount);

	const gensCountOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const gensCountNew = Number(e.target.value);
		if (Number(gensCountNew) < 15) {
			return;
		}
		if (gensCount === 25) {
			setLegendaryPrev(true);
		} else {
			setLegendaryPrev(false);
		}
		setGentCountChanged(true);
		setGentCount(gensCountNew);
		// setTimeout(() => setGentCountChanged(false), 200);
	};

	// const onHoverStart = (e: any) => {
	// 	setGentCountChanged(false);
	// 	imageHoverStart(e);
	// };

	const goToMarket = () => {
		controller.router.changePage(ERoute.Marketplace);
	};

	// const dragonImagesToLoadNext: any[] = Object.keys(dragonImages).filter(
	// 	(count: string) => count !== INTERVALS[14]
	// );
	// detectSliderVisible();

	return (
		<div
			className={style.dragonWithSlider}
			style={{
				background: isMobileWidth()
					? gensConfig[type].bgMob
					: isMobileOrTabletWidth()
					? gensConfig[type].bgTab
					: gensConfig[type].bg,
			}}
			// onScroll={detectSliderVisible}
			// onWheel={detectSliderVisible}
			// onTouchStart={detectSliderVisible}
			// onMouseEnter={detectSliderVisible}
			id={'dragonSlider'}
		>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.titleBlock}>
					<h1 className={cx(style.title, style.title1, 'headline-semi-large-font')}>
						{langService.getTranslationByPath(
							'preSale',
							'MainPage',
							'Slider',
							'title1'
						)}
						{/* <div className={style.InfoBtn}>
							<InfoIcon />
						</div> */}
					</h1>
					<h1 className={cx(style.title, style.title2, 'headline-semi-large-font')}>
						{langService.getTranslationByPath(
							'preSale',
							'MainPage',
							'Slider',
							'title2'
						)}
					</h1>
					<img src={gradientSvg} alt={''} />
				</div>
				<div className={style.contentWrapper}>
					<div className={style.leftPart}>
						<div className={style.infoPart}>
							<h5 className={'headline-semi-micro-font'}>
								{langService.getTranslationByPath(
									'preSale',
									'MainPage',
									'Slider',
									'cryptoDragons'
								)}
							</h5>
							<h2
								className={'headline-medium-font'}
								style={{ color: gensConfig[type].color }}
							>
								{dragonTypeLabel[type]}
							</h2>
							<p className={'body-semi-large-font'}>{gensConfig[type].text}</p>
						</div>
						<div className={style.imgPart}>
							<img
								className={cx(style.legendaryMark, {
									[style.appear]: type === EDragonType.Legendary,
									[style.disappear]:
										type !== EDragonType.Legendary && isLegendaryPrev,
								})}
								src={legendaryMark}
								alt={''}
							/>
							<div className={style.imageWrapper} id={'sliderImageWrap'}>
								{/* <img
									className={cx(style.dragonImg, {
										[style.imgChanged]: isGensCountChanged,
									})}
									src={dragonImages[gensCount]}
									id="sliderimage"
									// style={{
									// 	display:
									// 		gensCount === Number(INTERVALS[14]) ? 'block' : 'none',
									// }}
								/> */}
								{/* {isSliderVisible && */}
								{Object.keys(dragonImages).map((count: any) => (
									<img
										className={cx(style.dragonImg, {
											[style.imgChanged]: isGensCountChanged,
										})}
										src={dragonImages[Number(count)]}
										id="sliderimage"
										key={count}
										style={{
											display: gensCount === Number(count) ? 'block' : 'none',
										}}
										// onMouseEnter={onHoverStart}
										// onMouseOut={imageLeave}
									/>
								))}
								<img className={style.dragonShadow} src={dragonShadow} />
							</div>
							<div className={style.imgDesciptionWrap}>
								{langService.getTranslationByPath(
									'preSale',
									'MainPage',
									'Slider',
									'moveCursor'
								)}{' '}
								:)
							</div>
						</div>
					</div>
					<div className={style.sliderPart}>
						<div
							className={style.range}
							style={{
								backgroundImage: `url(${
									isMobileWidth()
										? gradientSliderMob
										: isMobileOrTabletWidth()
										? gradientSliderTablet
										: gradientSlider
								})`,
							}}
						>
							<div className={style.inputNoteWrap}>
								<div
									className={style.inputNoteBox}
									id={'inputNoteBox'}
									style={{
										left: isMobileWidth()
											? `${30.8 + 3 * (gensCount - 15)}%`
											: isMobileOrTabletWidth()
											? `${46.8 + 3.3 * (gensCount - 15)}%`
											: `${37.8 + 4.4 * (gensCount - 15)}%`,
									}}
								>
									<div
										className={cx(style.inputNote, {
											[style.countChanged]: isGensCountChanged,
										})}
									>
										<div
											className={style.inputNoteContent}
											style={{
												color: gensConfig[type].tooltipColor,
												backgroundColor: gensConfig[type].tooltipBg,
											}}
										>
											{dragonTypeLabel[type]}
											<span
												className={style.inputNoteCount}
												style={{
													color: gensConfig[type].tooltipBg,
													backgroundColor: gensConfig[type].tooltipColor,
												}}
											>
												{gensCount}
											</span>
										</div>
									</div>
								</div>
							</div>
							<input
								id={'sliderinput'}
								name={'sliderinput'}
								className={style.sliderinput}
								type="range"
								value={gensCount}
								min={Number(INTERVALS[0])}
								max={Number(INTERVALS[INTERVALS.length - 1])}
								onInput={gensCountOnChange}
							/>
						</div>
					</div>
					<div className={cx(style.infoPart, style.infoPartMob)}>
						<h5 className={'headline-semi-micro-font'}>
							{langService.getTranslationByPath(
								'preSale',
								'MainPage',
								'Slider',
								'cryptoDragons'
							)}
						</h5>
						<h2
							className={'headline-medium-font'}
							style={{ color: gensConfig[type].color }}
						>
							{dragonTypeLabel[type]} {gensCount}
						</h2>
						<p className={'body-semi-large-font'}>{gensConfig[type].text}</p>
						<div className={style.buttonWrapper}>
							<Button
								fullWidth
								buttonType={'void'}
								size={'large'}
								icon
								onClick={goToMarket}
							>
								{langService.getTranslationByPath(
									'preSale',
									'MainPage',
									'button',
									'buyAnEgg'
								)}
							</Button>
						</div>
					</div>
				</div>
			</ConstrainedBox>
		</div>
	);
};

const getTypeFromGensCount = (count: number): EDragonType => {
	if (count > 15 && count < 20) {
		return EDragonType.Rare;
	}
	if (count >= 20 && count < 25) {
		return EDragonType.Epic;
	}
	if (count === 25) {
		return EDragonType.Legendary;
	}
	return EDragonType.Common;
};

// const imageHoverStart = (event: React.MouseEvent<any>): any => {
// 	const card: any = event.target;
// 	card.style.transition = 'all 2s';
// 	card.addEventListener('mousemove', (e: any) => imageHover(e));
// };

// const imageHover = (e: any) => {
// 	const card: any = e.target;
// 	const xOffset = e.offsetX;
// 	const yOffset = e.offsetY;
// 	const cardHeight = card.clientHeight;
// 	const cardWidth = card.clientWidth;
// 	const heightCenter = Math.round(cardHeight / 2);
// 	const widthCenter = Math.round(cardWidth / 2);
// 	const rotateBaseValue = 10;
// 	const rotateXValue = ((yOffset - heightCenter) / heightCenter) * rotateBaseValue;
// 	const rotateYValue = ((widthCenter - xOffset) / widthCenter) * rotateBaseValue;

// 	card.style.transform = `rotateX(${rotateXValue}deg) rotateY(${rotateYValue}deg)`;
// 	card.style.transition = 'all 0s';
// };

// const imageLeave = (event: React.MouseEvent<any>): any => {
// 	const card: any = event.target;
// 	card.style.transform = '';
// 	card.style.transition = 'all 2s';
// 	card.removeEventListener('mousemove', (e: any) => imageHover(e));
// };
