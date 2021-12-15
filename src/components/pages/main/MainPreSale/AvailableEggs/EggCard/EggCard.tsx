import React, { useState } from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';

import { EEggType } from 'interfaces/Egg';
import { IEggTypeCard } from 'components/pages/main/MainPreSale/AvailableEggs/AvailableEggs';
import { Button } from 'components/common/buttons/Button/Button';
import { valueToPrecision } from 'utils/currency';
import { controller } from 'controllers/RootController';
import { RightArrowIcon } from 'components/common/icons/RightArrowIcon';
import { ERoute } from 'enum/route';
import { ReactComponent as InfoIcon } from 'static/icons/InfoIcon.svg';
import styles from 'components/pages/main/MainPreSale/AvailableEggs/EggCard/EggCard.module.scss';

import legendaryDragonImg from 'static/images/MainPage/available-eggs/legendary-type-egg.png';
import epicDragonImg from 'static/images/MainPage/available-eggs/epic-type-egg.png';
import commonDragonImg from 'static/images/MainPage/available-eggs/common-type-egg.png';

import { langService } from 'services/LangService';

export const EggCard: React.FC<IEggTypeCard> = observer(
	({ type, description, currentCost, eggsLeft, eggsTotal, images, tooltip }) => {
		const [showTooltip, setShowTooltip] = useState(false);

		return (
			<article className={styles.card}>
				<div className={styles.cardImage}>
					<picture>
						<source
							srcSet={`${images.srcWebp} 1x, ${images.srcWebp2x} 2x`}
							type="image/webp"
							media="(min-width: 600px)"
						/>
						<source
							srcSet={`${images.srcPng} 1x, ${images.srcPng2x} 2x`}
							media="(min-width: 600px)"
						/>
						<source
							srcSet={`${images.srcMobileWebp} 1x, ${images.srcMobileWebp2x} 2x`}
							type="image/webp"
						/>
						<img
							src={images.srcMobilePng}
							srcSet={`${images.srcMobilePng2x} 2x`}
							alt={`${type} Dragon`}
						/>
					</picture>
				</div>
				<div className={cx(styles.cardContent, styles[`cardContent${type}`])}>
					<div
						className={cx(
							type === EEggType.Random && styles.tooltipWrapper__randomEgg779,
							styles.tooltipWrapper,
							'body-small-font'
						)}
						style={{ display: showTooltip ? 'unset' : 'none' }}
					>
						{tooltip}
					</div>
					<div className={styles.cardHeader}>
						<div className={styles.eggType}>
							<h5
								className={cx(
									styles.title,
									'headline-micro-font',
									'sky-font-color'
								)}
							>
								{langService.getTranslationByPath(
									'preSale',
									'availableEggs',
									'eggType',
									EEggType[type],
									'title'
								)}
							</h5>
							<span
								className={styles.info}
								onMouseOver={() => setShowTooltip(true)}
								onMouseLeave={() => setShowTooltip(false)}
							>
								<div
									className={styles.tooltipTriangle}
									style={{ display: showTooltip ? 'unset' : 'none' }}
								/>
								<InfoIcon />
							</span>
						</div>
						{description.map((paragraph, index) => (
							<p key={index} className={styles.description}>
								{paragraph}
							</p>
						))}
						{type === EEggType.Random && (
							<div className={styles.variants}>
								<div className={cx(styles.variant, styles.variantLegendary)}>
									<div className={styles.variantImage}>
										<img src={legendaryDragonImg} alt="Legendary egg" />
										<div className={styles.variantType}>
											{langService.getTranslationByPath(
												'egg',
												'type',
												'legendary'
											)}
										</div>
									</div>
									<h6 className={styles.variantChance}>1/100</h6>
								</div>

								<div className={cx(styles.variant, styles.variantEpic)}>
									<div className={styles.variantImage}>
										<img src={epicDragonImg} alt="Epic egg" />
										<div className={styles.variantType}>
											{langService.getTranslationByPath(
												'egg',
												'type',
												'epic'
											)}
										</div>
									</div>
									<h6 className={styles.variantChance}>1/1000</h6>
								</div>

								<div className={cx(styles.variant, styles.variantCommon)}>
									<div className={styles.variantImage}>
										<img src={commonDragonImg} alt="Common egg" />
										<div className={styles.variantType}>
											{langService.getTranslationByPath(
												'egg',
												'type',
												'common'
											)}
										</div>
									</div>
									<h6 className={styles.variantChance}>1/8790</h6>
								</div>
							</div>
						)}
					</div>

					<div className={styles.cardFooter}>
						<div className={styles.currentCost}>
							<h3 className={cx(styles.eth, 'headline-small-font', 'sky-font-color')}>
								{currentCost} ETH
							</h3>
							<h6 className="body-medium-font ghost-white-font-color">
								/ $
								{valueToPrecision(controller.convertEthToDollars(currentCost), 2)}
							</h6>
						</div>
						<Button
							to={ERoute.Marketplace}
							buttonType="default"
							size="large"
							fontSize="large"
							icon={{
								component: <RightArrowIcon width={24} height={24} fill="#97979B" />,
								side: 'right',
								gap: 8,
							}}
							fullWidth
							classNames={['hover-transformation']}
						>
							{langService.getTranslationByPath(
								'preSale',
								'MainPage',
								'button',
								'buyAnEgg'
							)}
						</Button>
						<div className={styles.counter}>
							<h5
								className={cx(
									styles.count,
									'headline-micro-font',
									'sky-font-color'
								)}
							>
								{eggsLeft}/{eggsTotal}
							</h5>
							<span className={cx(styles.left, 'body-medium-font')}>
								{langService.getTranslationByPath(
									'preSale',
									'MainPage',
									'availableEggs',
									'eggsLeft'
								)}
							</span>
						</div>
					</div>
				</div>
			</article>
		);
	}
);
