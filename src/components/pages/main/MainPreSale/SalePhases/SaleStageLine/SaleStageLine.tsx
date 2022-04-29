import React, { useEffect, useRef, useState } from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/SalePhases/SaleStageLine/SaleStageLine.module.scss';

import { observer } from 'mobx-react-lite';
import { SaleStage } from '../SaleStage/SaleStage';
import { ESaleStageState, IPhaseStep } from 'controllers/presale/ReserveController';
import { clamp, map, range, throttle } from 'lodash';
import { ReactComponent as ArrowIcon } from 'static/icons/ArrowRight.svg';
import { isMobileOrTabletWidth } from 'utils/responsive';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { controller } from 'controllers/RootController';

interface ISaleStageLine {
	stages: IPhaseStep[];
	id?: string;
	forMainPage?: boolean;
	hidden?: boolean;
}
const centalizeSalesCards = (id?: string) => {
	const stagesWrapper = document.getElementById(`stages-wrapper${id || ''}`);
	const liveWrapper = document.getElementById(`liveWrapper${id || ''}`);
	if (stagesWrapper && liveWrapper) {
		stagesWrapper.scrollLeft = 0;
		stagesWrapper.scrollTo({
			left:
				liveWrapper.offsetLeft +
				stagesWrapper.offsetLeft +
				liveWrapper.offsetWidth / 2 -
				stagesWrapper.offsetWidth / 2,
		});
	}
}

const pointsCount = 4;

export const SaleStageLine: React.FC<ISaleStageLine> = observer(({ stages, forMainPage, id, hidden = false }) => {
	const sliderElement = useRef<HTMLDivElement>(null);
	const sliderContentWrapper = useRef<HTMLDivElement>(null);
	const activeElement = useRef<HTMLDivElement>(null);
	const passiveElement = useRef<HTMLDivElement>(null);
	const {currentSale} = controller.home.reserveController;

	const [currentActivePoint, setCurrentActivePoint] = useState(0);
	const [currentScrollLeft, setCurrentScrollLeft] = useState(0);
	const [showNavigation, setShowNavigation] = useState(false);
	useEffect(() => {
		if (sliderContentWrapper.current && sliderElement.current && sliderContentWrapper.current.scrollWidth > sliderElement.current.offsetWidth) {
			setShowNavigation(true);
		}
	}, [sliderContentWrapper.current, sliderElement.current]);

	useEffect(() => {
		if (sliderElement.current && activeElement.current) {
			centalizeSalesCards(id);
		}
	}, [currentSale.price]);

	const slide = (side: 'left' | 'right') => {
		if (!sliderElement?.current) return;
		const currentScroll = sliderElement.current.scrollLeft;
		const scrollWidth = (sliderContentWrapper.current?.scrollWidth || 0) / (pointsCount);
		const newScroll =
			side === 'right' ? currentScroll + scrollWidth : currentScroll - scrollWidth;
		sliderElement.current.scrollTo({
			top: 0,
			left: newScroll,
			behavior: 'smooth',
		});
	};

	const throttledSetCurrentActivePoint = throttle((activePoint: number, scrollLeft) => {
		setCurrentActivePoint(activePoint);
		setCurrentScrollLeft(scrollLeft);
	}, 50);

	const onScroll = (e: any) => {
		const scrollLeft = e.target.scrollLeft;

		const scrollableWidth = (sliderContentWrapper.current?.scrollWidth || 0) / (pointsCount);

		const percent = (scrollLeft / scrollableWidth) * 100;
		const pointPercent = 100 / (pointsCount - 3) + 1;
		const currentActivePoint = scrollLeft === 0 ? 0 : Math.floor(percent / pointPercent) + 1;
		throttledSetCurrentActivePoint(clamp(currentActivePoint, 0, pointsCount), scrollLeft);
	};


	return (
		<>
			<div
				className={cx(style.scrollWrapper, {
					[style.notFullScreen]: !forMainPage,
					[style.fullScreen]: forMainPage,
					[style.noScroll]: hidden,
				})}
				id={`stages-wrapper${id || ''}`}
				ref={sliderElement}
				onScroll={onScroll}
			>
				<div className={style.wrapper} ref={sliderContentWrapper}>
					<div className={style.fakeItem} aria-id="fake-item-left" />
					{stages.map((stage, index) => (
						<div
							className={cx(style.stageBox, !index && style.first, !!stage.isActive && style.activeBox)}
							id={stage.state === ESaleStageState.Live || stage.isActive ? `liveWrapper${id || ''}` : ''}
							ref={stage.isActive ? activeElement : passiveElement}
							style={{
								display: !hidden || stage.isActive || (stages[index + 1] && stages[index + 1].isActive) ? 'flex' : 'none',
							}}
						>
							{stage.state === ESaleStageState.SoldOut && index < stages.length - 1 &&
								<div className={cx(style.ethStepContainer, index === 0 && style.first, (stages[index + 1].state !== ESaleStageState.SoldOut)  && style.last, (stages[index + 1].state === ESaleStageState.SoldOut) && index === stages.length - 2 && style.lastSold)}>
									<div className={style.ethPrice}>+0.01 Eth</div>
									<div className={cx(style.ethStepBorder)} />
								</div>
							}
							{(stage?.state === ESaleStageState.Live || stage?.isActive) && !!index &&
								<div className={style.ethStepContainer}>
									<div className={style.ethPrice}></div>
									<div className={cx(style.ethStepBorder, style.ethActiveStepBorder)} />
								</div>
							}
							<div className={cx(style.saleStageWrapper, {
								[style.live]: stage.state === ESaleStageState.Live || stage.isActive,
							})}>
								<SaleStage
									key={stage.price}
									state={stage.state}
									price={stage.price}
									quantity={stage.quantity}
									isActive={stage.isActive}
									title={stage.title}
									forMainPage={forMainPage}
								/>
							</div>
						</div>
					))}
					<div className={cx(style.fakeItem, style.right)} aria-id="fake-item-right" />
				</div>

			</div>
			{!isMobileOrTabletWidth() && !forMainPage && !!showNavigation  && !hidden && (
				<ConstrainedBox wrapperClass={style.navigation}>
					<div className={style.navigationWrapper}>
						<div
							className={cx(
								style.navigationButton,
								style.navLeft,
								currentScrollLeft > 0 && style.navActive
							)}
							onClick={() => slide('left')}
						>
							<ArrowIcon />
						</div>
						<div className={style.progressBar}>
							{map(range(pointsCount), (i) => {
								return (
									<div
										key={i}
										className={cx(
											style.progressPoint,
											currentActivePoint === i &&
												style.activeProgressPoint
										)}
									/>
								);
							})}
						</div>
						<div
							className={cx(
								style.navigationButton,
								style.navRight,
								currentActivePoint < pointsCount - 1 && style.navActive
							)}
							onClick={() => slide('right')}
						>
							<ArrowIcon />
						</div>
					</div>
				</ConstrainedBox>
			)}
		</>
	);
});
