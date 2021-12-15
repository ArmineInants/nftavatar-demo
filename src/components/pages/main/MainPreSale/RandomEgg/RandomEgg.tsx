import React from 'react';
import cx from 'classnames';
import style from 'components/pages/main/MainPreSale/RandomEgg/RandomEgg.module.scss';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
// import { EggCard } from 'components/pages/dragonEgg/EggCard/EggCard';
// import { EEggType } from 'interfaces/Egg';
// import image from 'static/images/MainPage/preSaleRandomEgg/image.png';

import randomDragonPng from 'static/images/MainPage/randomEgg/random-dragon-egg-thorn.png';
import randomDragonPng2x from 'static/images/MainPage/randomEgg/random-dragon-egg-thorn@2x.png';
import randomDragonMobilePng from 'static/images/MainPage/randomEgg/random-dragon-egg-thorn-mobile.png';
import randomDragonMobilePng2x from 'static/images/MainPage/randomEgg/random-dragon-egg-thorn-mobile@2x.png';

import randomEgg1Png from 'static/images/MainPage/randomEgg/random-egg1.png';
import randomEgg1Png2x from 'static/images/MainPage/randomEgg/random-egg1@2x.png';
import randomEgg1MobilePng from 'static/images/MainPage/randomEgg/random-egg1.png';
import randomEgg1MobilePng2x from 'static/images/MainPage/randomEgg/random-egg1@2x.png';

import randomEgg2Png from 'static/images/MainPage/randomEgg/random-egg2.png';
import randomEgg2Png2x from 'static/images/MainPage/randomEgg/random-egg2@2x.png';
import randomEgg2MobilePng from 'static/images/MainPage/randomEgg/random-egg2.png';
import randomEgg2MobilePng2x from 'static/images/MainPage/randomEgg/random-egg2@2x.png';

import randomEgg3Png from 'static/images/MainPage/randomEgg/random-egg3.png';
import randomEgg3Png2x from 'static/images/MainPage/randomEgg/random-egg3@2x.png';
import randomEgg3MobilePng from 'static/images/MainPage/randomEgg/random-egg3.png';
import randomEgg3MobilePng2x from 'static/images/MainPage/randomEgg/random-egg3@2x.png';

import { langService } from 'services/LangService';

export const RandomEgg: React.FC = () => {
	return (
		<section className={style.section} id={'random-egg-section'}>
			<ConstrainedBox>
				<h1 className={cx('sky-font-color', style.title)}>
					{langService.getTranslationByPath('preSale', 'MainPage', 'RandomEgg', 'title1')}
					<br />
					{langService.getTranslationByPath('preSale', 'MainPage', 'RandomEgg', 'title2')}
				</h1>
				<p className={cx(style.description, 'body-semi-large-font')}>
					{langService.getTranslationByPath(
						'preSale',
						'MainPage',
						'RandomEgg',
						'text',
						'1'
					)}{' '}
					<span className={style.bold}>
						{langService.getTranslationByPath(
							'preSale',
							'MainPage',
							'RandomEgg',
							'NFTCount'
						)}
					</span>{' '}
					{langService.getTranslationByPath(
						'preSale',
						'MainPage',
						'RandomEgg',
						'text',
						'2'
					)}{' '}
					{/*<br />*/}
					<span className={style.commonType}>
						{langService.getTranslationByPath('dragon', 'type', 'common')}
					</span>{' '}
					<span className={style.epicType}>
						{langService.getTranslationByPath('dragon', 'type', 'epic')}
					</span>{' '}
					and{' '}
					<span className={style.legendaryType}>
						{langService.getTranslationByPath('dragon', 'type', 'legendary')}
					</span>{' '}
					{langService.getTranslationByPath(
						'preSale',
						'MainPage',
						'RandomEgg',
						'text',
						'3'
					)}
				</p>
				<div className={style.sectionContent}>
					<div className={style.sectionLeft}>
						<div className={style.images}>
							<div className={style.imageEgg1}>
								<picture>
									<source
										srcSet={`${randomEgg1Png} 1x, ${randomEgg1Png2x} 2x`}
										media="(min-width: 769px)"
									/>
									<img
										src={randomEgg1MobilePng}
										srcSet={`${randomEgg1MobilePng2x} 2x`}
										alt={`Random Dragon`}
									/>
								</picture>
							</div>
							<div className={style.imageEgg2}>
								<picture>
									<source
										srcSet={`${randomEgg2Png} 1x, ${randomEgg2Png2x} 2x`}
										media="(min-width: 769px)"
									/>
									<img
										src={randomEgg2MobilePng}
										srcSet={`${randomEgg2MobilePng2x} 2x`}
										alt={`Random Dragon`}
									/>
								</picture>
							</div>
							<div className={style.imageEgg3}>
								<picture>
									<source
										srcSet={`${randomEgg3Png} 1x, ${randomEgg3Png2x} 2x`}
										media="(min-width: 769px)"
									/>
									<img
										src={randomEgg3MobilePng}
										srcSet={`${randomEgg3MobilePng2x} 2x`}
										alt={`Random Dragon`}
									/>
								</picture>
							</div>
						</div>
					</div>
					<article className={style.card}>
						<div className={style.cardImage}>
							<picture>
								<source
									srcSet={`${randomDragonPng} 1x, ${randomDragonPng2x} 2x`}
									media="(min-width: 769px)"
								/>
								<img
									src={randomDragonMobilePng}
									srcSet={`${randomDragonMobilePng2x} 2x`}
									alt={`Random Dragon`}
								/>
							</picture>
						</div>
						<div className={cx(style.cardContent, style[`cardContentRandom`])}>
							<div className={style.cardHeader}>
								<div className={style.eggType}>
									<h5 className={cx('headline-micro-font', 'sky-font-color')}>
										{langService.getTranslationByPath(
											'preSale',
											'MainPage',
											'RandomEgg',
											'card',
											'title'
										)}
									</h5>
								</div>
								<p className={style.description}>
									{langService.getTranslationByPath(
										'preSale',
										'MainPage',
										'RandomEgg',
										'card',
										'description'
									)}
								</p>
							</div>
						</div>
					</article>
				</div>
			</ConstrainedBox>
		</section>
	);
};
