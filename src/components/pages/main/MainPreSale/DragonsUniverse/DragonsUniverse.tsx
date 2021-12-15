import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/DragonsUniverse/DragonsUniverse.module.scss';

import StepNumber1 from './components/stepNumbers/1.svg';
import StepNumber2 from './components/stepNumbers/2.svg';
import StepNumber3 from './components/stepNumbers/3.svg';

import Arrow1 from './components/arrows/1.svg';
import Arrow2 from './components/arrows/2.svg';
import Arrow3 from './components/arrows/3.svg';

import Arrow1Tablet from './components/arrows/tablet/1.svg';
import Arrow2Tablet from './components/arrows/tablet/2.svg';
import Arrow3Tablet from './components/arrows/tablet/3.svg';

import Arrow1Mobile from './components/arrows/mobile/1.svg';
import Arrow2Mobile from './components/arrows/mobile/2.svg';
import Arrow3Mobile from './components/arrows/mobile/3.svg';

import Egg from './components/egg-min.png';
import Dragon from './components/dragon-min.png';
import Dragon3 from './components/dragon3-min.png';
import UnderlineImg from './components/underline.svg';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';

import { EDragonType } from 'interfaces/Dragon';

import FlowerEllipse from 'static/icons/MainPage/preSaleMainScreen/flower-ellipse.svg';
import Icon1 from 'components/pages/main/MainPreSale/DragonsUniverse/components/icons/icon1-min.png';
import Icon2 from './components/icons/icon2-min.png';
import Icon3 from './components/icons/icon3-min.png';

import { langService } from 'services/LangService';

export const DragonsUniverse: React.FC = () => {
	return (
		<section className={cx(style.section, 'ravine-font-color')}>
			<ConstrainedBox>
				<div className={style.titleBlock}>
					<h1 className={style.title}>
						{langService.getTranslationByPath(
							'preSale',
							'MainPage',
							'DragonsUniverse',
							'title',
							'1'
						)}
					</h1>
					<h1 className={style.title}>
						{langService.getTranslationByPath(
							'preSale',
							'MainPage',
							'DragonsUniverse',
							'title',
							'2'
						)}
					</h1>
					<img src={UnderlineImg} alt="" />
				</div>
				<div className={style.content}>
					<div className={style.steps}>
						<div id="step1" className={style.step}>
							<img className={style.stepImage} src={Egg} alt="Cryptodragon egg" />
							<div className={style.stepContent}>
								<div className={style.stepNumber}>
									<img src={StepNumber1} alt="" />
								</div>
								<img
									className={cx(style.arrow, 'hidden-tablet')}
									src={Arrow1}
									alt=""
								/>
								<img
									className={cx(style.arrow, 'show-tablet', 'hidden-mobile')}
									src={Arrow1Tablet}
									alt=""
								/>
								<img
									className={cx(style.arrow, 'show-mobile')}
									src={Arrow1Mobile}
									alt=""
								/>
								<div className={style.description}>
									<h1>
										{langService.getTranslationByPath(
											'preSale',
											'MainPage',
											'DragonsUniverse',
											'step1',
											'title'
										)}
									</h1>
									<span>
										{langService.getTranslationByPath(
											'preSale',
											'MainPage',
											'DragonsUniverse',
											'step1',
											'description'
										)}
									</span>
								</div>
							</div>
						</div>
						<div id="step2" className={style.step}>
							<img className={style.stepImage} src={Dragon} alt="Cryptodragon egg" />
							<div className={style.stepContent}>
								<div className={style.stepNumber}>
									<img src={StepNumber2} alt="" />
								</div>
								<img
									className={cx(style.arrow, 'hidden-tablet')}
									src={Arrow2}
									alt=""
								/>
								<img
									className={cx(style.arrow, 'show-tablet', 'hidden-mobile')}
									src={Arrow2Tablet}
									alt=""
								/>
								<img
									className={cx(style.arrow, 'show-mobile')}
									src={Arrow2Mobile}
									alt=""
								/>
								<div className={style.description}>
									<h1>
										{langService.getTranslationByPath(
											'preSale',
											'MainPage',
											'DragonsUniverse',
											'step2',
											'title1'
										)}
										&nbsp;
										<span className={style.highlight}>
											{langService.getTranslationByPath(
												'preSale',
												'MainPage',
												'DragonsUniverse',
												'step2',
												'title2'
											)}
										</span>
									</h1>
									<span>
										{langService.getTranslationByPath(
											'preSale',
											'MainPage',
											'DragonsUniverse',
											'step2',
											'description'
										)}
									</span>
								</div>
							</div>
						</div>
						<div id="step3" className={style.step}>
							<img className={style.stepImage} src={Dragon3} alt="Cryptodragon" />
							<div className={style.stepContent}>
								<div className={style.stepNumber}>
									<img src={StepNumber3} alt="" />
								</div>
								<img
									className={cx(style.arrow, 'hidden-tablet')}
									src={Arrow3}
									alt=""
								/>
								<img
									className={cx(style.arrow, 'show-tablet', 'hidden-mobile')}
									src={Arrow3Tablet}
									alt=""
								/>
								<img
									className={cx(style.arrow, 'show-mobile')}
									src={Arrow3Mobile}
									alt=""
								/>
								<div className={style.description}>
									<h1>
										{langService.getTranslationByPath(
											'preSale',
											'MainPage',
											'DragonsUniverse',
											'step3',
											'title'
										)}
									</h1>
									<div>
										<div
											className={cx(
												style.dragonType,
												style['dragonType--gray']
											)}
										>
											{EDragonType.Common}
										</div>
										<div
											className={cx(
												style.dragonType,
												style['dragonType--blue']
											)}
										>
											{EDragonType.Rare}
										</div>
										<div
											className={cx(
												style.dragonType,
												style['dragonType--violet']
											)}
										>
											{EDragonType.Epic}
										</div>
										<div
											className={cx(
												style.dragonType,
												style['dragonType--orange']
											)}
										>
											{EDragonType.Legendary}
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div className={style.options}>
						<h1 className={style.subTitle}>
							{langService.getTranslationByPath(
								'preSale',
								'MainPage',
								'DragonsUniverse',
								'options',
								'title1'
							)}
							&nbsp;
							<span className={cx(style.pointer, 'flower-font-color')}>
								{langService.getTranslationByPath(
									'preSale',
									'MainPage',
									'DragonsUniverse',
									'options',
									'title2'
								)}
								<img src={FlowerEllipse} alt="" />
							</span>
						</h1>
						<div className={style.items}>
							<div className={style.item}>
								<img src={Icon1} alt="" />
								<span>
									{langService.getTranslationByPath(
										'preSale',
										'MainPage',
										'DragonsUniverse',
										'option1',
										'title'
									)}
								</span>
							</div>
							<div className={style.item}>
								<img src={Icon2} alt="" />
								<span>
									{langService.getTranslationByPath(
										'preSale',
										'MainPage',
										'DragonsUniverse',
										'option2',
										'title'
									)}
								</span>
							</div>
							<div className={style.item}>
								<img src={Icon3} alt="" />
								<span>
									{langService.getTranslationByPath(
										'preSale',
										'MainPage',
										'DragonsUniverse',
										'option3',
										'title'
									)}
								</span>
							</div>
						</div>
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
};
