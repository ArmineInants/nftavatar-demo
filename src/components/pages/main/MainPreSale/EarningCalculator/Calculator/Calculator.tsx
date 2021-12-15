import React, { useState } from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';
import { throttle } from 'lodash';

import { Button } from 'components/common/buttons/Button/Button';
import { Range } from 'components/common/inputs/Range/Range';
import { RightArrowIcon } from 'components/common/icons/RightArrowIcon';
import { abbreviateNumber, numberWithSpaces } from 'utils/numbers';
import { sliderTransform } from 'utils/sliderTransform';
import { valueToPrecision } from 'utils/currency';
import { INTERVALS, DEFAULT_INTERVAL } from 'constants/calculator';
import { controller } from 'controllers/RootController';
import { ReactComponent as InfoIcon } from 'static/icons/InfoIcon.svg';
import calculatorMarkerSvg from 'static/icons/MainPage/calculator/calculator-marker.svg';
import styles from 'components/pages/main/MainPreSale/EarningCalculator/Calculator/Calculator.module.scss';
import { langService } from 'services/LangService';
import { viewportScrollTo } from 'utils/viewport';

export const Calculator: React.FC = observer(() => {
	const [breedCount, setBreedCount] = useState(DEFAULT_INTERVAL);
	const [isDisabledTips, setIsDisabledTips] = useState(false);
	const [showTooltip, setShowTooltip] = useState(false);

	const { count, income } = sliderTransform(breedCount);

	const handleRangeChange = React.useCallback((value: number): void => {
		if (!isDisabledTips && value !== DEFAULT_INTERVAL) {
			setIsDisabledTips(true);
		}

		setBreedCount(value);
	}, []);

	return (
		<div className={styles.calculator}>
			<div className={styles.calculatorHeader}>
				<h3 className={cx(styles.calculatorTitle, 'headline-micro-font')}>
					<span className={styles.calculatorTitleMarker}>
						{langService.getTranslationByPath(
							'preSale',
							'MainPage',
							'earningCalculator',
							'calculatorTitle1'
						)}
						<img src={calculatorMarkerSvg} alt="" />
					</span>{' '}
					<br />
					{langService.getTranslationByPath(
						'preSale',
						'MainPage',
						'earningCalculator',
						'calculatorTitle2'
					)}
				</h3>
				<div
					className={styles.calculatorInfoBtn}
					onMouseEnter={() => setShowTooltip(true)}
					onMouseLeave={() => setShowTooltip(false)}
					onTouchStart={() => setShowTooltip(true)}
					onTouchCancel={() => setShowTooltip(false)}
				>
					<div
						className={cx(styles.tooltipWrapper, 'body-small-font')}
						style={{ display: showTooltip ? 'unset' : 'none' }}
					>
						{langService.getTranslationByPath(
							'mainPreSale',
							'earningCalculator',
							'tooltip',
							'text'
						)}
					</div>
					<div
						className={styles.tooltipTriangle}
						style={{ display: showTooltip ? 'unset' : 'none' }}
					/>
					<InfoIcon />
				</div>
			</div>
			<div className={styles.calculatorBreeding}>
				<div>
					<h5
						className={cx(
							styles.calculatorSubtitle,
							'body-small-font',
							'ghost-white-font-color'
						)}
					>
						{langService.getTranslationByPath(
							'preSale',
							'MainPage',
							'earningCalculator',
							'calculatorBreedingTitle'
						)}
					</h5>
					<h2 className="headline-medium-font">{numberWithSpaces(count)}</h2>
				</div>
				<div
					className={cx(
						styles.calculatorBreedingDragCaption,
						isDisabledTips && styles.hiddenTip
					)}
				>
					<p className="body-micro-font">
						{langService.getTranslationByPath(
							'preSale',
							'MainPage',
							'earningCalculator',
							'calculatorBreedingDragCaption'
						)}
					</p>
				</div>
			</div>
			<div className={styles.calculatorSlider}>
				<Range
					step="0.001"
					range={{
						min: 0,
						max: 100,
					}}
					rangeValue={breedCount}
					onChangeCallback={throttle(handleRangeChange, 30)}
					isStopAnimation={isDisabledTips}
				/>
				<div className={styles.calculatorSliderSteps}>
					{INTERVALS.map((interval, index) => (
						<div key={interval} className={styles.step}>
							<span className={styles.stepNumber}>
								{abbreviateNumber(interval, 1, true)}
							</span>
							{index === 0 ? (
								<div>
									<div
										className={cx(styles.stepMiniStep, styles.stepMiniStep__3)}
									/>
									<div
										className={cx(styles.stepMiniStep, styles.stepMiniStep__4)}
									/>
								</div>
							) : index === INTERVALS.length - 1 ? (
								<div>
									<div
										className={cx(styles.stepMiniStep, styles.stepMiniStep__1)}
									/>
									<div
										className={cx(styles.stepMiniStep, styles.stepMiniStep__2)}
									/>
								</div>
							) : (
								<div>
									<div
										className={cx(styles.stepMiniStep, styles.stepMiniStep__1)}
									/>
									<div
										className={cx(styles.stepMiniStep, styles.stepMiniStep__2)}
									/>
									<div
										className={cx(styles.stepMiniStep, styles.stepMiniStep__3)}
									/>
									<div
										className={cx(styles.stepMiniStep, styles.stepMiniStep__4)}
									/>
								</div>
							)}
						</div>
					))}
				</div>
			</div>
			<div className={styles.calculatorIncome}>
				<div>
					<h5
						className={cx(
							styles.calculatorSubtitle,
							'body-small-font',
							'ghost-white-font-color'
						)}
					>
						Earnings
					</h5>
					<h2 className="headline-semi-large-font">
						$
						{numberWithSpaces(
							Math.round(controller.convertEthToDollars(income.toString()))
						)}
					</h2>
				</div>
				<div className={styles.calculatorEth}>
					<p>{valueToPrecision(income, 3)} ETH</p>
				</div>
			</div>
			<Button
				id={'mint-an-egg-calculator'}
				classNames={[styles.calculatorCta, 'hover-transformation']}
				size="large"
				fontSize="large"
				icon={{
					component: <RightArrowIcon width={24} height={24} fill="#97979B" />,
					side: 'right',
					gap: 8,
				}}
				fullWidth
				onClick={() => viewportScrollTo('main-wait-list')}
			>
				{langService.getTranslationByPath('preSale', 'MainPage', 'mintBtnText')}
			</Button>
		</div>
	);
});
