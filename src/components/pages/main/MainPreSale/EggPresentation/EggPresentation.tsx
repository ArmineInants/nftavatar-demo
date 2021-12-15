import React, { useState } from 'react';
import cx from 'classnames';
import style from 'components/pages/main/MainPreSale/EggPresentation/EggPresentation.module.scss';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import egg_1 from 'static/images/MainPage/preSaleEggPresentation/presentation-egg1.png';
import egg_2 from 'static/images/MainPage/preSaleEggPresentation/presentation-egg2.png';
import egg_3 from 'static/images/MainPage/preSaleEggPresentation/presentation-egg3.png';
import dragon_1 from 'static/images/MainPage/preSaleEggPresentation/presentation-dragon1.png';
import dragon_2 from 'static/images/MainPage/preSaleEggPresentation/presentation-dragon2.png';
import dragon_3 from 'static/images/MainPage/preSaleEggPresentation/presentation-dragon3.png';
import step_1 from 'static/images/MainPage/preSaleEggPresentation/egg-presentation-step1.png';
import step_2 from 'static/images/MainPage/preSaleEggPresentation/egg-presentation-step2.png';
import dotsBG from 'static/backgrounds/egg-presentation-dots-bg.svg';
import { langService } from 'services/LangService';
import { ReactComponent as InfoIcon } from 'static/icons/InfoIcon.svg';

export const EggPresentation: React.FC = () => {
	const [showTooltip, setShowTooltip] = useState(false);
	return (
		<section
			className={style.section}
			id={'egg-presentation'}
			style={{ backgroundImage: `url(${dotsBG})` }}
		>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.textWrapper}>
					<div className={style.textContent}>
						<div className={style.stepWrapper}>
							<div
								className={style.stepImg}
								style={{ backgroundImage: `url(${step_1})` }}
							/>
							<h3 className={cx(style.title, 'sky-font-color')}>
								{langService.getTranslationByPath(
									'preSale',
									'MainPage',
									'eggPresentation',
									'step1',
									'title'
								)}
							</h3>
						</div>
						<p className={cx(style.description, 'body-semi-large-font')}>
							{langService.getTranslationByPath(
								'preSale',
								'MainPage',
								'eggPresentation',
								'step1',
								'description'
							)}
						</p>
					</div>
					<div
						className={style.infoBtn}
						onMouseEnter={() => setShowTooltip(true)}
						onMouseLeave={() => setShowTooltip(false)}
						onTouchStart={() => setShowTooltip(true)}
						onTouchCancel={() => setShowTooltip(false)}
					>
						<div
							className={cx(style.tooltipWrapper, 'body-small-font')}
							style={{ display: showTooltip ? 'unset' : 'none' }}
						>
							{langService.getTranslationByPath(
								'mainPreSale',
								'eggPresentation',
								'tooltip',
								'text'
							)}
						</div>
						<div
							className={style.tooltipTriangle}
							style={{ display: showTooltip ? 'unset' : 'none' }}
						/>
						<InfoIcon />
					</div>
				</div>
				<figure className={style.imageContent}>
					<div className={style.rowEggs} id={'egg-presentation-eggs'}>
						<img
							className={style.egg1}
							id="parallax-preview-egg-1"
							src={egg_1}
							alt="NFT Egg"
						/>
						<img
							className={style.egg2}
							id="parallax-preview-egg-2"
							src={egg_2}
							alt="NFT Egg"
						/>
						<img
							className={style.egg3}
							id="parallax-preview-egg-3"
							src={egg_3}
							alt="NFT Egg"
						/>
					</div>
					<div className={style.planet} />
				</figure>
			</ConstrainedBox>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.textWrapper}>
					<div className={style.textContent}>
						<div className={style.stepWrapper}>
							<div
								className={style.stepImg}
								style={{ backgroundImage: `url(${step_2})` }}
							/>
							<h3 className={cx(style.title, 'sky-font-color')}>
								{langService.getTranslationByPath(
									'preSale',
									'MainPage',
									'eggPresentation',
									'step2',
									'title'
								)}
							</h3>
						</div>
						<p className={cx(style.description, 'body-semi-large-font')}>
							{langService.getTranslationByPath(
								'preSale',
								'MainPage',
								'eggPresentation',
								'step2',
								'description'
							)}
						</p>
					</div>
				</div>
				<figure className={style.imageContent}>
					<div className={style.rowDragons} id={'egg-presentation-dragons'}>
						<img
							className={style.orangeDragon}
							id="parallax-preview-dragon-1"
							src={dragon_1}
							alt="Blue Dragon"
						/>
						<img
							className={style.lightBlueDragon}
							id="parallax-preview-dragon-2"
							src={dragon_2}
							alt="Light blue Dragon"
						/>
						<img
							className={style.blueDragon}
							id="parallax-preview-dragon-3"
							src={dragon_3}
							alt="Orange Dragon"
						/>
					</div>
				</figure>
			</ConstrainedBox>
		</section>
	);
};
