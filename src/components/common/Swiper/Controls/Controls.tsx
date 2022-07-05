import React, { useEffect, useState, useRef } from 'react';
import cx from 'classnames';
import { useSwiper } from 'swiper/react/swiper-react';
import range from 'lodash/range';

import style from './Controls.module.scss';

interface ControlsProps {
	totalSlides: number;
	totalSlidesPerView: number;
}

export const Controls: React.FC<ControlsProps> = ({ totalSlides, totalSlidesPerView }) => {
	const scrollableBar = useRef<HTMLDivElement>(null);
	const swiper = useSwiper();
	const [activeIndex, setActiveIndex] = useState(0);
	const totalSnapGrid = Math.ceil(totalSlides / totalSlidesPerView);
	const isLastSlideIncomplete = !!(totalSlides % totalSlidesPerView);

	const bar = scrollableBar.current;
	if (activeIndex > 3 && bar) {
		const translate: number = Number(bar.style.transform.substring(11).slice(0, -3)) || 0;
		if (!translate) {
			if (activeIndex < totalSlides) {
				bar.style.transform = `translateX(${-32 * (activeIndex - 3)}px)`;
			} else {
				bar.style.transform = `translateX(${-32 * (activeIndex - 4)}px)`;
			}
		}
	}
	useEffect(() => {
		swiper.on('snapIndexChange', (swiperEvent) => {
			const bar = scrollableBar?.current;
			// @ts-ignore
			const currentIndex = swiper.snapIndex;
			if (isLastSlideIncomplete && swiperEvent.progress > 0.97 && swiper.activeIndex / totalSlidesPerView > currentIndex) {
				// @ts-ignore
				setActiveIndex(swiper.snapIndex + 1);
			} else {
				// @ts-ignore
				setActiveIndex(swiper.snapIndex);
				if (swiper.activeIndex > swiper.previousIndex && bar && currentIndex > 2 && currentIndex < totalSnapGrid - 1) {
					const translate: number =
					Number(bar.style.transform.substring(11).slice(0, -3)) || 0;
					if ((currentIndex * 32 + translate) / 32 > 2) {
						bar.style.transform = `translateX(${-32 + translate}px)`;
					}
				} else if (swiper.activeIndex < swiper.previousIndex && bar && currentIndex < totalSnapGrid - 3 && currentIndex > 0) {
					const translate: number =
						Number(bar.style.transform.substring(11).slice(0, -3)) || 0;
					if ((currentIndex * 32 + translate) / 32 <= 0) {
						bar.style.transform = `translateX(${32 + translate}px)`;
					}
				}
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
			<div className={style.controls__progressBarVisible}>
				<div
					className={style.controls__progressBar}
					style={{ width: `${32 * totalSnapGrid}px` }}
					ref={scrollableBar}
				>
					{range(totalSnapGrid).map((item) => (
						<div
							className={cx(style.controls__progressBar__point, {
								[style.controls__progressBar__point_active]: activeIndex === item,
							})}
							key={item}
						/>
					))}
				</div>

			</div>
			<button
				disabled={activeIndex === totalSnapGrid - 1}
				className={style.controls__buttonNext}
				onClick={handleClickNext}
			/>
		</div>
	);
};
