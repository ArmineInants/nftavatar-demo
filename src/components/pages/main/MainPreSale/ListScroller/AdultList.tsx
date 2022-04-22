import React, { useEffect, useRef, useState } from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';

import { AvatarCard } from 'components/novatar/NovatarStubCardScroller/AvatarCard';
import style from 'components/pages/main/MainPreSale/ListScroller/List.module.scss';
import { clamp, map, range, throttle } from 'lodash';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { ReactComponent as ArrowIcon } from 'static/icons/ArrowRight.svg';
import { isMobileWidth } from 'utils/responsive';

const cardCount = 42;
const pointsCount = 5;
const cardPercentWidth = 1;
const itemsToScroll = isMobileWidth() ? 1 : 2;

export const AdultList: React.FC = observer(() => {
	const sliderElement = useRef<HTMLDivElement>(null);
	const sliderContentWrapper = useRef<HTMLDivElement>(null);
	const slideContentWidth = useRef(0);
	const [currentActivePoint, setCurrentActivePoint] = useState(0);
	const [currentPoint, setCurrentPoint] = useState(0);
	const [currentScrollLeft, setCurrentScrollLeft] = useState(0);

	const slide = (side: 'left' | 'right') => {
		if (!(sliderElement?.current && sliderContentWrapper?.current)) return;
		const currentScroll = sliderElement.current.scrollLeft;
		const wrapperWidth = sliderContentWrapper.current.getBoundingClientRect().width;
		const scrollWidth = (wrapperWidth + 24) * itemsToScroll;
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
		const cardWidth = wrapperWidth * cardPercentWidth;
		const cardContentWidth = cardWidth * cardCount;
		slideContentWidth.current = cardContentWidth;

		sliderElement?.current.addEventListener('scroll', (e: any) => {
			const scrollLeft = e.target?.scrollLeft;
			const scrollableWidth = (wrapperWidth + 24) * itemsToScroll;
			const percent = (scrollLeft / scrollableWidth);
			const currentActivePoint = Math.ceil(percent);
			setCurrentPoint(currentActivePoint);
			throttledSetCurrentActivePoint(
				clamp(currentActivePoint, 0, pointsCount - 1),
				scrollLeft
			);
		});
	}, []);

	return (
		<section className={style.section}>
			<div className={style.novatarList}>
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
							currentPoint < cardCount/itemsToScroll - 1 && style.navActive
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
