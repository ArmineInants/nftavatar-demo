import React, { useEffect, useRef, useState } from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';

import { AvatarCard } from 'components/novatar/NovatarStubCardScroller/AvatarCard';
import style from 'components/pages/main/MainPreSale/ListScroller/List.module.scss';
import { map, range } from 'lodash';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { ReactComponent as ArrowIcon } from 'static/icons/ArrowRight.svg';
import { isMobileOrTabletWidth, isMobileWidth } from 'utils/responsive';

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
const cardPercentWidth = 1;
const itemsToScroll = isMobileOrTabletWidth() ? 1 : 2;
const gap = isMobileOrTabletWidth() ? 12 : 24;

export const GalleryList: React.FC<IGalleryList> = observer(({type}) => {
	const cardCount = cardsCount[type];
	const totalSlides = cardCount / itemsToScroll;
	const sliderElement = useRef<HTMLDivElement>(null);
	const sliderContentWrapper = useRef<HTMLDivElement>(null);
	const sliderNavElement = useRef<HTMLDivElement>(null);
	const slideContentWidth = useRef(0);
	const [currentActivePoint, setCurrentActivePoint] = useState(1);

	const slide = (side: 'left' | 'right') => {
		if (!(sliderElement?.current && sliderContentWrapper?.current)) return;
		const currentScroll = sliderElement.current.scrollLeft;
		const wrapperWidth = sliderContentWrapper.current.getBoundingClientRect().width;
		const scrollWidth = (wrapperWidth + gap) * itemsToScroll;
		const newScroll =
			side === 'right' ? currentScroll + scrollWidth : currentScroll - scrollWidth;
		sliderElement.current.scrollTo({
			top: 0,
			left: newScroll,
			behavior: 'smooth',
		});
	};

	const throttledSetCurrentActivePoint = (activePoint: number) => {
		setCurrentActivePoint(activePoint);
	};

	const usePreviousValue = (value: any) => {
		const ref = useRef(1);
		useEffect(() => {
		  ref.current = value;
		});
		return ref.current;
	}

	const previousValue = usePreviousValue(currentActivePoint);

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
	useEffect(() => {
		if (!(sliderElement?.current && sliderContentWrapper?.current)) return;
		const wrapperWidth = sliderContentWrapper.current.getBoundingClientRect().width;
		const cardWidth = wrapperWidth * cardPercentWidth;
		const cardContentWidth = cardWidth * cardCount;
		slideContentWidth.current = cardContentWidth;


		sliderElement?.current.addEventListener('scroll', (e: any) => {
			const scrollLeft = e.target?.scrollLeft;
			const scrollableWidth = (wrapperWidth + gap) * itemsToScroll;
			const percent = (scrollLeft / scrollableWidth);
			const delta = isMobileWidth() ? 0 : 1
			const activePoint = (Math.ceil(percent) + delta ) || 1;
			if (activePoint > totalSlides || activePoint < 1) {return;}
			throttledSetCurrentActivePoint(
				activePoint,
			);
		});
	}, []);

	useEffect(() => {
		const bar = sliderNavElement.current;
		if (previousValue > currentActivePoint && currentActivePoint !== 1) {
			if (bar && currentActivePoint < totalSlides - 1 && currentActivePoint > 1) {
				const translate: number = Number(bar.style.transform.substring(11).slice(0, -3)) || 0;
				if ((currentActivePoint * 32 + translate) / 32 <= 1) {
					bar.style.transform = `translateX(${32 + translate}px)`;
				}
			}
		} else if (previousValue < currentActivePoint && currentActivePoint < totalSlides) {
			if (bar && currentActivePoint > pointsCount - 2) {
				const translate: number =
					Number(bar.style.transform.substring(11).slice(0, -3)) || 0;
				if ((currentActivePoint * 32 + translate) / 32 > pointsCount - 1) {
					bar.style.transform = `translateX(${-32 + translate}px)`;
				}
			}
		}
	}, [currentActivePoint]);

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
						onClick={() => slide('left')}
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
						onClick={() => slide('right')}
					>
						<ArrowIcon />
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
});
