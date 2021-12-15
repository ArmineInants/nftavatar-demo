import React, { useState, useEffect, useRef } from 'react';
import cx from 'classnames';

import styleTooltip from 'components/common/Tooltip/Tooltip.module.scss';
import style from 'components/charts/LineChart.module.scss';

type TPointProps = {
	name: string;
	pointX: number;
	pointY: number;
	color: string;
	tooltip?: {
		title?: string;
		text?: string;
	};
};

export const Point: React.FC<TPointProps> = ({ name, pointX, pointY, color, tooltip }) => {
	const [isPointHovered, setIsPointHovered] = useState(false);
	const [tooltipSize, setTooltipSize] = useState<{
		width: number;
		height: number;
	}>({
		width: 0,
		height: 0,
	});

	const tooltipRef = useRef(null);

	useEffect(() => {
		if (tooltipRef.current) {
			setTooltipSize({
				// @ts-ignore
				width: tooltipRef.current.offsetWidth,
				// @ts-ignore
				height: tooltipRef.current.offsetHeight,
			});
		}
	}, [isPointHovered, tooltip]);

	const tooltipPositionX = pointX - tooltipSize.width / 2;
	const tooltipPositionY = pointY - tooltipSize.height - 20;

	return (
		<React.Fragment>
			{isPointHovered && (
				<React.Fragment>
					<foreignObject
						className={style.tooltipWrapper}
						x={tooltipPositionX}
						y={tooltipPositionY}
						width="100"
						height="80"
					>
						<div
							className={cx(
								styleTooltip.tooltip,
								styleTooltip[`tooltip--common`],
								styleTooltip[`tooltip__side--bottom`],
								style.tooltip
							)}
							ref={tooltipRef}
						>
							<span className={styleTooltip.tooltip__text}>{tooltip?.title}</span>
							<label className="body-micro-font moon-font-color">
								{tooltip?.text}
							</label>
						</div>
					</foreignObject>
					<circle
						r="8"
						cx={pointX}
						cy={pointY}
						fill="white"
						stroke="rgba(24, 39, 75, 0.08)"
					/>
				</React.Fragment>
			)}
			<circle r="3" cx={pointX} cy={pointY} fill={color} />
			<circle
				r="9"
				id={`${name}-pointZone`}
				cx={pointX}
				cy={pointY}
				fillOpacity="0"
				onMouseOver={() => setIsPointHovered(true)}
				onMouseOut={() => setIsPointHovered(false)}
			/>
		</React.Fragment>
	);
};
