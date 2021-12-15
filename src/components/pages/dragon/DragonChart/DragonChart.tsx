import React from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';

import { controller } from 'controllers/RootController';

import { LineChart } from 'components/charts/LineChart';
import { Alert } from 'components/charts/statuses/Alert';

import style from 'components/pages/dragon/DragonChart/DragonChart.module.scss';

import { EChartColors } from 'enum/charts';

import { langService } from 'services/LangService';

import { valueToPrecision } from 'utils/currency';
import { convertWeiToEth } from 'utils/web3';

type TDragonChartProps = {
	title: string;
	chartColor: EChartColors;
	price: string;
	duration: string;
	startTime: string;
	startPrice: string;
	endPrice: string;
	actionBlockContent?: any;
	shouldShowIssueMessage?: boolean;
};

export const DragonChart: React.FC<TDragonChartProps> = observer(
	({
		title,
		chartColor,
		price,
		duration,
		startTime,
		startPrice,
		endPrice,
		actionBlockContent,
		shouldShowIssueMessage = false,
	}) => {
		const { convertEthToDollars } = controller;

		const startPriceInEth = convertWeiToEth(startPrice);
		const endPriceInEth = convertWeiToEth(endPrice);

		const endTime = parseInt(startTime) + parseInt(duration) * 60 * 60;

		const currentTime = Math.floor(new Date().getTime() / 1000);

		const hoursLeft = currentTime >= endTime ? 0 : Math.floor((endTime - currentTime) / 3600);

		const noChart = price === '0';

		return (
			<div className={cx(style.dragonChart, noChart && style.dragonChart__noChart)}>
				<div className={style.currentPrice}>
					<span className={style.blockTitle}>{title}</span>
					<div className={style.priceBlock}>
						<span className={style.value}>
							{noChart
								? langService.getTranslationByPath('common', 'free')
								: valueToPrecision(price)}
						</span>
						{!noChart && (
							<React.Fragment>
								<span className={style.valuePostfix}>ETH</span>
								<span className={style.priceInDollars}>
									${convertEthToDollars(price)}
								</span>
							</React.Fragment>
						)}
					</div>
				</div>

				{!noChart && (
					<div className={style.timeLeft}>
						<span className={style.blockTitle}>
							{langService.getTranslationByPath('dragon', 'timeLeft')}
						</span>
						<span className={style.value}>
							{hoursLeft} {langService.getTranslationByPath('common', 'hours')}
						</span>
					</div>
				)}

				<div className={style.actionBlock}>{actionBlockContent}</div>

				{shouldShowIssueMessage && (
					<div className={style.informer}>
						<Alert />
					</div>
				)}

				{!noChart && (
					<React.Fragment>
						<div className={style.chart}>
							<LineChart
								data={[
									{
										x: 0,
										y: parseFloat(startPriceInEth),
									},
									{
										x: 1,
										y: parseFloat(endPriceInEth),
									},
								]}
								chartColor={chartColor}
								timeTotal={parseFloat(duration)}
								timeLeft={hoursLeft}
								currentPrice={price}
							/>
						</div>
						<div className={style.startPrice}>
							<span>
								{langService.getTranslationByPath('dragon', 'priceStarted')}
							</span>
							<span>{startPriceInEth} ETH</span>
						</div>
						<div className={style.endPrice}>
							<span>{langService.getTranslationByPath('dragon', 'priceEnded')}</span>
							<span>{endPriceInEth} ETH</span>
						</div>
					</React.Fragment>
				)}
			</div>
		);
	}
);
