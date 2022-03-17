import React, { useState, useRef, useEffect } from 'react';

import cx from 'classnames';
import style from 'components/pages/main/MainPreSale/SalePhases/SalePhases.module.scss';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { isMobileOrTabletWidth, isMobileWidth } from 'utils/responsive';
import { map, range, throttle } from 'lodash';
import { ReactComponent as ArrowIcon } from 'static/icons/ArrowRight.svg';
import { PhaseCard } from './PhaseCard/PhaseCard';
import DutchAuctionCard from './DutchAuctionCard';
import phaseFirstIllustration from './components/phase-1.png';
import phaseSecondIllustration from './components/phase-2.png';
import { controller } from 'controllers/RootController';
import { observer } from 'mobx-react-lite';

const pointsCount = 3;

export const SalePhases: React.FC = observer(() => {
	const {phases, phase1steps, phase2steps, activePhase} = controller.home.reserveController;
	const [onMobile, setOnMobile] = useState(isMobileWidth());
	const sliderElement = useRef<HTMLDivElement>(null);
	const sliderContentWrapper = useRef<HTMLDivElement>(null);
	const activePhaseWrapper = useRef<HTMLDivElement>(null);
	const passivePhaseWrapper = useRef<HTMLDivElement>(null);

	const [currentActivePoint, setCurrentActivePoint] = useState(0);
	const [currentScrollLeft, setCurrentScrollLeft] = useState(0);

	useEffect(() => {
		const stagesWrapper = sliderElement.current;
		const liveWrapper = activePhaseWrapper.current;
		if (liveWrapper && stagesWrapper && onMobile && activePhase !== '1' ) {
			let containerWidth = 360;
			if (window.innerWidth < 360) {
				containerWidth = 0;
			}
			stagesWrapper.scrollTo({
				left:
					window.innerWidth / 2 +
					liveWrapper.offsetWidth / 2 -
					containerWidth / 2,
			});
		}
	}, [activePhaseWrapper.current, sliderElement.current, activePhase]);

	const slide = (side: 'left' | 'right') => {
		if (!sliderElement?.current) return;
		const currentScroll = sliderElement.current.scrollLeft;
		const scrollWidth = isMobileWidth() ? 1032 / 3 : 1032 / 6;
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
		const scrollLeft = e.target?.scrollLeft;

		const scrollableWidth = isMobileWidth() ? 1032 / 3 : 1032 / 6;
		let activePoint = 0;
		if (scrollLeft > 0 && scrollableWidth >= scrollLeft) {
			activePoint = 1;
		}
		if (scrollableWidth < scrollLeft) {
			activePoint = 2;
		}
		if (scrollLeft === 0) {
			activePoint = 0;
		}
		throttledSetCurrentActivePoint(activePoint, scrollLeft);
	};

	useEffect(() => {
		const handleResize = () => {
			setOnMobile(isMobileWidth());
			if (onMobile) {
			}
		};

		window.addEventListener('resize', handleResize);
	});

	return (
		<section className={style.section}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.wrapper}>
					<div className={style.titleBlock}>
						<h1 className={cx(style.title, 'headline-semi-large-font')}>
							Novatar Sales Phases
						</h1>

						<p className={cx('body-font-20', style.description)}>
							Get you Novatar through one of the Sales Phases! First 2 Phases (20k Novatars) will offer Novatars in batches of 1000, with the price increasing by 0.01 ETH for each consecutive batch. The last phase is a Dutch Auction. 
						</p>
					</div>
				</div>
			</ConstrainedBox>
			<div className={style.novatarList}>
				<div className={style.sliderList} ref={sliderElement} onScroll={onScroll}>
					<ConstrainedBox boxClass={style.box}>
						<div className={style.wrapper}>
							<div className={style.phasesWrap} ref={sliderContentWrapper}>
								<div ref={activePhase === '1' ? activePhaseWrapper : passivePhaseWrapper}>
									<PhaseCard
										phase={phases[1]}
										stages={phase1steps}
										image={phaseFirstIllustration}
									/>
								</div>
								<div ref={activePhase === '2' ? activePhaseWrapper : passivePhaseWrapper}>
									<PhaseCard
										phase={phases[2]}
										stages={phase2steps}
										image={phaseSecondIllustration}
									/>
								</div>
								<DutchAuctionCard
									phase={phases[3]}
								/>
							</div>
						</div>
					</ConstrainedBox>
				</div>
				{!!isMobileOrTabletWidth() && (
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
			</div>
		</section>
	);
});
