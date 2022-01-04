import React, { useEffect, useRef, useState } from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';

import { AvatarCard } from 'components/egg/EggStubCardScroller/AvatarCard';
import style from 'components/pages/main/MainPreSale/ListScroller/List.module.scss';
// import { langService } from 'services/LangService';
import { clamp, map, range, throttle } from 'lodash';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
// import { BlurredFigure } from 'components/common/BlurredFigure/BlurredFigure';
import { ReactComponent as ArrowIcon } from 'static/icons/ArrowRight.svg';

const cardCount = 12;
const pointsCount = 5;
const cardPercentWidth = 1;

export const ChildrenList: React.FC = observer(() => {
	// const { eggListController } = controller.home;

	const sliderElement = useRef<HTMLDivElement>(null);
	const sliderContentWrapper = useRef<HTMLDivElement>(null);
	const slideContentWidth = useRef(0);

	// -1 - scroll start, 0 - anywhere else, 1 - scroll end
	const [currentActivePoint, setCurrentActivePoint] = useState(0);
	const [currentScrollLeft, setCurrentScrollLeft] = useState(0);

	const slide = (side: 'left' | 'right') => {
		if (!(sliderElement?.current && slideContentWidth?.current)) return;
		const currentScroll = sliderElement.current.scrollLeft;
		const scrollWidth = slideContentWidth?.current * (100 / 5 / 100) - 24;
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

	useEffect(() => {
		if (!(sliderElement?.current && sliderContentWrapper?.current)) return;
		const wrapperWidth = sliderContentWrapper.current.getBoundingClientRect().width;
		// 34 is the card persent width
		const cardWidth = wrapperWidth * cardPercentWidth;
		const cardContentWidth = cardWidth * cardCount;
		slideContentWidth.current = cardContentWidth;

		sliderElement?.current.addEventListener('scroll', (e: any) => {
			const scrollLeft = e.target?.scrollLeft;
			const scrollableWidth =
				cardContentWidth -
				(sliderElement as any)?.current.getBoundingClientRect().width +
				24 * cardCount;
			const percent = (scrollLeft / scrollableWidth) * 100;
			const pointPercent = 100 / pointsCount;
			const currentActivePoint = Math.floor(percent / pointPercent);
			throttledSetCurrentActivePoint(
				clamp(currentActivePoint, 0, pointsCount - 1),
				scrollLeft
			);
		});
	}, []);

	return (
		<section className={style.section}>
			<div className={style.eggList}>
				{/* <BlurredFigure className={style.eclipse} /> */}
				<div className={style.sliderList} ref={sliderElement}>
					<ConstrainedBox wrapperClass={style.sliderConstraintWrapper}>
						<div className={style.sliderConstraintInner} ref={sliderContentWrapper}>
							{range(1, cardCount + 1).map((i) => {
								return (
									<AvatarCard
										skin={i}
										key={i}
										id={i}
										className={style.sliderItem}
										children
									/>
								);
							})}
						</div>
					</ConstrainedBox>
				</div>
			</div>
			<ConstrainedBox>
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
										currentActivePoint === i && style.activeProgressPoint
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
		</section>
	);
});
