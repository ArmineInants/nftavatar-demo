import React, { useEffect, useState } from 'react';
import cx from 'classnames';
import { useSwiper } from 'swiper/react/swiper-react';
import { range } from 'lodash';
import { isMobileOrTabletWidth } from 'utils/responsive';

import style from './Controls.module.scss';

interface ControlsProps {
	totalSlides: number;
	totalSlidesPerView: number;
}

export const Controls: React.FC<ControlsProps> = ({
	totalSlides,
	totalSlidesPerView,
}) => {
	const swiper = useSwiper();
	const [activeIndex, setActiveIndex] = useState(0);
	const totalSnapGrid = Math.ceil(totalSlides / totalSlidesPerView);
	const isLastSlideIncomplete = !!(totalSlides % totalSlidesPerView);
	const viewSnapGrid = totalSnapGrid > 6 ? 6 : totalSnapGrid;
	let activePoint = Math.floor(activeIndex / (totalSnapGrid / 6));
	if (activePoint === viewSnapGrid - 1 && activeIndex !== totalSnapGrid - 1) {
		activePoint = viewSnapGrid - 2;
	}
	if (activePoint === 0 && activeIndex !== 0) {
		activePoint = 1;
	}

	useEffect(() => {
		swiper.on('snapIndexChange', (swiperEvent) => {
			if (isMobileOrTabletWidth() && isLastSlideIncomplete && swiperEvent.progress > 0.98) {
				// @ts-ignore
				setActiveIndex(swiper.snapIndex + 1);
			} else {
				// @ts-ignore
				setActiveIndex(swiper.snapIndex);
			}
		});
	}, []);

	const handleClickPrev = () => {
		swiper.slidePrev();
	};
	const handleClickNext = () => {
		swiper.slideNext();
	};

	return (
		<div className={style.controls}>
			<button
				disabled={activeIndex === 0}
				className={style.controls__buttonPrev}
				onClick={handleClickPrev}
			/>
			<div className={style.controls__progressBar}>
				{range(viewSnapGrid).map((item) => (
					<div
						className={cx(style.controls__progressBar__point, {
							[style.controls__progressBar__point_active]: activePoint === item,
						})}
						key={item}
					/>
				))}
			</div>
			<button
				disabled={activeIndex === totalSnapGrid - 1}
				className={style.controls__buttonNext}
				onClick={handleClickNext}
			/>
		</div>
	);
};
