import React, {useRef, useState } from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';

import { AvatarCard } from 'components/novatar/NovatarStubCardScroller/AvatarCard';
import style from 'components/pages/main/MainPreSale/ListScroller/List.module.scss';
import { map, range } from 'lodash';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { ReactComponent as ArrowIcon } from 'static/icons/ArrowRight.svg';
import { isMobileOrTabletWidth } from 'utils/responsive';

export enum EGalleryType {
	children = 'children',
	adult = 'adult',
}

interface IGalleryList {
	type: EGalleryType;
}

const cardsCount = {
	adult: 42,
	children: 16,
};
const pointsCount = 5;
const itemsToScroll = isMobileOrTabletWidth() ? 1 : 2
const gap = isMobileOrTabletWidth() ? 12 : 24;

export const GalleryList: React.FC<IGalleryList> = observer(({type}) => {
	const cardCount = cardsCount[type];
	const totalSlides = cardCount / itemsToScroll;
	const sliderElement = useRef<HTMLDivElement>(null);
	const sliderContentWrapper = useRef<HTMLDivElement>(null);
	const sliderNavElement = useRef<HTMLDivElement>(null);
	const [currentActivePoint, setCurrentActivePoint] = useState(1);
	const [currentScrollLeft, setCurrentScrollLeft] = useState(0);

	const slide = (side: 'left' | 'right') => {
		if (!(sliderElement?.current && sliderContentWrapper?.current)) return;
		const wrapperWidth = sliderContentWrapper.current.getBoundingClientRect().width;
		const scrollWidth = (wrapperWidth + gap) * itemsToScroll;
		const newScroll = side === 'right' ? (currentActivePoint - 1) * scrollWidth + scrollWidth : (currentActivePoint - 1) * scrollWidth - scrollWidth;

		sliderElement.current.scrollTo({
			top: 0,
			left: newScroll,
			behavior: 'smooth',
		});
	};

	const throttledSetCurrentActivePoint = (activePoint: number, scrollLeft: number) => {
		setCurrentActivePoint(activePoint);
		setCurrentScrollLeft(scrollLeft);
	};

	const bar = sliderNavElement.current;
	if (currentActivePoint > 4 && bar) {
		const translate: number = Number(bar.style.transform.substring(11).slice(0, -3)) || 0;
		if (!translate) {
			if (currentActivePoint < totalSlides) {
				bar.style.transform = `translateX(${-32 * (currentActivePoint - 4)}px)`;
			} else {
				bar.style.transform = `translateX(${-32 * (currentActivePoint - 5)}px)`;
			}
		}
	}

	const onScroll = (e: any) => {
		if (!sliderElement?.current || !sliderContentWrapper.current) return;
			const wrapperWidth = sliderContentWrapper.current.getBoundingClientRect().width;
			const scrollLeft = sliderElement.current.scrollLeft;
			const scrollableWidth = (wrapperWidth + gap) * itemsToScroll;
			const percent = (scrollLeft / scrollableWidth) / 100;
			const pointPercent = 100 * percent;
			let activePoint = (Math.round(pointPercent) + 1) || 1;

			if (activePoint > totalSlides) {
				activePoint = totalSlides
			}
			if (activePoint < 1) {
				activePoint = 1
			}

			if (currentActivePoint > activePoint && activePoint > 1 && bar && activePoint < totalSlides - 1) {
				const translate: number = Number(bar.style.transform.substring(11).slice(0, -3)) || 0;
				const delta = currentActivePoint - activePoint;
				if ((activePoint * 32 + translate) / 32 <= 1) {
					bar.style.transform = `translateX(${32 * (delta) + translate}px)`;
				}
			}
			if (currentActivePoint <= activePoint && activePoint < totalSlides && bar && activePoint > pointsCount - 2) {
				const translate: number = Number(bar.style.transform.substring(11).slice(0, -3)) || 0;
				const delta = activePoint - currentActivePoint;
				if ((activePoint * 32 + translate) / 32 > pointsCount - 1) {
					bar.style.transform = `translateX(${-32 * (delta) + translate}px)`;
				}
			}
			if (bar && activePoint === totalSlides) {
				bar.style.transform = `translateX(${-32 * (totalSlides - pointsCount)}px)`;
			}
			if (bar && activePoint === 1) {
				bar.style.transform = `translateX(${0}px)`;
			}

			if (scrollLeft > (totalSlides - 1) * scrollableWidth) {
				e.preventDefault();
				setTimeout(() => scrollToEnd((totalSlides - 1) * scrollableWidth, scrollableWidth), 400);
			}
	
			throttledSetCurrentActivePoint(
				activePoint,
				scrollLeft,
			);
	}

	const scrollToEnd = (scrollLeft: number, scrollableWidth: number) => {
		if (!sliderElement?.current) return;
		if (currentScrollLeft > (totalSlides - 1) * scrollableWidth) {
			sliderElement.current.scrollLeft = scrollLeft;
		}
	};

	return (
		<section className={style.section}>
			<div className={style.novatarList}>
				<div className={style.sliderList} ref={sliderElement} onScroll={onScroll}>
					<ConstrainedBox wrapperClass={style.sliderConstraintWrapper}>
						<div className={style.sliderConstraintInner} ref={sliderContentWrapper}>
							{range(1, cardCount + 1).map((i) => {
								return (
									<AvatarCard
										skin={i}
										key={i}
										id={i}
										className={style.sliderItem}
										children={type === EGalleryType.children}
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
							currentActivePoint > 1 && style.navActive
						)}
						onClick={() => currentActivePoint > 1 && slide('left')}
					>
						<ArrowIcon />
					</div>
					<div className={style.progressBarVisible}>
						<div
							className={style.progressBar}
							style={{ width: `${32 * totalSlides + 110 / totalSlides}px` }}
							ref={sliderNavElement}
						>
							{map(range(1, totalSlides + 1), (i) => {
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
					</div>
					<div
						className={cx(
							style.navigationButton,
							style.navRight,
							currentActivePoint < totalSlides && style.navActive
						)}
						onClick={() => currentActivePoint < totalSlides && slide('right')}
					>
						<ArrowIcon />
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
});
