import React, { useEffect, useState } from 'react';
import cx from 'classnames';
import { useSwiper } from 'swiper/react/swiper-react';
import { range } from 'lodash';
import { isMobileOrTabletWidth } from 'utils/responsive';

import style from './Controls.module.scss';

interface ControlsProps {
	totalSlides: number;
	slidesPerView: number;
	totalSlidesPerView: number;
}

export const Controls: React.FC<ControlsProps> = ({
	totalSlides,
	totalSlidesPerView,
	slidesPerView,
}) => {
	const swiper = useSwiper();
	const [activeIndex, setActiveIndex] = useState(1);
	const snapGrid = totalSlides / totalSlidesPerView;

	useEffect(() => {
		swiper.on('realIndexChange', () => {
			const nextActiveIndex = swiper.activeIndex
				? Math.ceil(swiper.activeIndex / slidesPerView)
				: snapGrid;
			setActiveIndex(nextActiveIndex <= snapGrid ? nextActiveIndex : 1);
		});
	}, []);

	const handleClickPrev = () => {
		swiper.slidePrev();
	};
	const handleClickNext = () => {
		if (isMobileOrTabletWidth() && activeIndex === snapGrid) {
			// swiper.s(1);
			swiper.slideToLoop(1);
		} else {
			swiper.slideNext();
		}
	};
	// console.log('activeIndex set = ', activeIndex);

	return (
		<div className={style.controls}>
			<div className={style.controls__buttonPrev} onClick={handleClickPrev} />
			<div className={style.controls__progressBar}>
				{range(snapGrid).map((item) => (
					<div
						className={cx(style.controls__progressBar__point, {
							[style.controls__progressBar__point_active]: activeIndex === item + 1,
						})}
						key={item}
					/>
				))}
			</div>
			<div className={style.controls__buttonNext} onClick={handleClickNext} />
		</div>
	);
};
