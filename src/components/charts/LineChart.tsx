import React from 'react';
import { observer } from 'mobx-react-lite';

import { Point } from 'components/charts/Point';
import style from 'components/charts/LineChart.module.scss';

import { EChartColors } from 'enum/charts';

import { controller } from 'controllers/RootController';
import { valueToPrecision } from 'utils/currency';

const STROKE = 2;
const NUMBER_OF_HORIZONTAL_GUIDES = 7;
const NUMBER_OF_VERTICAL_GUIDES = 7;

const COLOR_SCHEMES = {
	yellow: {
		color: '255, 213, 64',
		passedPathColor: '#FFB800',
		leftPathColor: '#FFE483',
	},
	violet: {
		color: '119, 66, 238',
		passedPathColor: '#7742EE',
		leftPathColor: '#DED2FB',
	},
};

type ILineChartProps = {
	data: {
		x: number;
		y: number;
	}[];
	timeTotal: number;
	timeLeft: number;
	chartColor?: EChartColors;
	currentPrice: string;
	height?: number;
	width?: number;
};

export const LineChart: React.FC<ILineChartProps> = observer(
	({
		data,
		chartColor = EChartColors.Yellow,
		timeTotal,
		timeLeft,
		currentPrice,
		height = 135,
		width = 500,
	}) => {
		const { convertEthToDollars } = controller;

		const padding = 5;
		const chartWidth = width - padding * 2;
		const chartHeight = height - padding * 2;

		const xCoordinatesForVerticalGuides = new Array(NUMBER_OF_VERTICAL_GUIDES)
			.fill(0)
			.map((_, index) => {
				const ratio = index / (NUMBER_OF_VERTICAL_GUIDES - 1);

				return padding + ratio * (width - padding * 2);
			});

		const maximumXFromData = Math.max(...data.map((e) => e.x));
		const maximumYFromData = Math.max(...data.map((e) => e.y));

		const transformPointForChart = (point: { x: number; y: number }) => {
			const x = (point.x / maximumXFromData) * chartWidth + padding;
			const y = chartHeight - (point.y / maximumYFromData) * chartHeight + padding;

			return [x, y];
		};

		const points = data.map((point) => transformPointForChart(point));
		const [startPoint, endPoint] = points;

		const relLength = timeLeft > 0 ? (timeTotal - timeLeft) / timeLeft : 0;

		const currentDayPointX = (startPoint[0] + relLength * endPoint[0]) / (1 + relLength);
		const currentDayPointY = (startPoint[1] + relLength * endPoint[1]) / (1 + relLength);

		const pointsAsString = points.map((point) => point.join(',')).join(' ');
		const gradientPoints = `${transformPointForChart({ x: 0, y: 0 }).join(
			','
		)} ${pointsAsString} ${transformPointForChart({ x: 1, y: 0 }).join(',')}`;

		const Axis = ({ points }: { points: string }) => (
			<polyline fill="none" stroke="#ccc" strokeWidth=".5" points={points} />
		);

		const XAxis = () => (
			<Axis
				points={`${padding},${height - padding} ${width - padding},${height - padding}`}
			/>
		);

		const VerticalGuides = (): any => {
			const startY = padding;
			const endY = height - padding;

			return xCoordinatesForVerticalGuides.map((xCoordinate, index) => {
				return (
					<React.Fragment key={index}>
						<polyline
							fill="none"
							stroke="#ccc"
							strokeWidth=".5"
							points={`${xCoordinate},${startY} ${xCoordinate},${endY}`}
						/>
					</React.Fragment>
				);
			});
		};

		const HorizontalGuides = (): any => {
			const startX = padding;
			const endX = width - padding;

			return new Array(NUMBER_OF_HORIZONTAL_GUIDES).fill(0).map((_, index) => {
				const ratio = (index + 1) / NUMBER_OF_HORIZONTAL_GUIDES;

				const yCoordinate = chartHeight - chartHeight * ratio + padding;

				return (
					<React.Fragment key={index}>
						<polyline
							fill="none"
							stroke={'#ccc'}
							strokeWidth=".5"
							points={`${startX},${yCoordinate} ${endX},${yCoordinate}`}
						/>
					</React.Fragment>
				);
			});
		};

		return (
			<React.Fragment>
				<svg
					className={style.lineChartBox}
					viewBox={`0 0 ${width} ${height}`}
					preserveAspectRatio="none"
				>
					<defs>
						<linearGradient
							id="yellowGradient"
							x1="0"
							y1="0"
							x2="0"
							y2="1"
							gradientTransform="rotate(45)"
						>
							<stop
								offset="0%"
								stopColor={`rgba(${COLOR_SCHEMES.yellow.color}, 0.3)`}
							/>
							<stop
								offset="50%"
								stopColor={`rgba(${COLOR_SCHEMES.yellow.color}, 0)`}
							/>
						</linearGradient>
						<linearGradient
							id="violetGradient"
							x1="0"
							y1="0"
							x2="0"
							y2="1"
							gradientTransform="rotate(45)"
						>
							<stop
								offset="0%"
								stopColor={`rgba(${COLOR_SCHEMES.violet.color}, 0.3)`}
							/>
							<stop
								offset="50%"
								stopColor={`rgba(${COLOR_SCHEMES.violet.color}, 0)`}
							/>
						</linearGradient>
					</defs>

					<XAxis />
					<VerticalGuides />
					<HorizontalGuides />

					<line
						x1={startPoint[0]}
						y1={startPoint[1]}
						x2={currentDayPointX}
						y2={currentDayPointY}
						stroke={COLOR_SCHEMES[chartColor].passedPathColor}
						strokeWidth={STROKE}
					/>
					<line
						x1={currentDayPointX}
						y1={currentDayPointY}
						x2={endPoint[0]}
						y2={endPoint[1]}
						stroke={COLOR_SCHEMES[chartColor].leftPathColor}
						strokeWidth={STROKE}
					/>

					<polyline fill={`url(#${chartColor}Gradient)`} points={gradientPoints} />

					<Point
						name="startPoint"
						pointX={startPoint[0]}
						pointY={startPoint[1]}
						color={COLOR_SCHEMES[chartColor].passedPathColor}
						tooltip={{
							title: `${valueToPrecision(data[0].y)} ETH`,
							text: `$${convertEthToDollars(data[0].y.toString()).toString()}`,
						}}
					/>
					<Point
						name="currentPoint"
						pointX={currentDayPointX}
						pointY={currentDayPointY}
						color={COLOR_SCHEMES[chartColor].passedPathColor}
						tooltip={{
							title: `${valueToPrecision(currentPrice)} ETH`,
							text: `$${convertEthToDollars(currentPrice).toString()}`,
						}}
					/>
					<Point
						name="endPoint"
						pointX={endPoint[0]}
						pointY={endPoint[1]}
						color={`rgba(${COLOR_SCHEMES[chartColor].color}, 1)`}
						tooltip={{
							title: `${data[1].y.toString()} ETH`,
							text: `$${convertEthToDollars(data[1].y.toString()).toString()}`,
						}}
					/>
				</svg>
			</React.Fragment>
		);
	}
);
