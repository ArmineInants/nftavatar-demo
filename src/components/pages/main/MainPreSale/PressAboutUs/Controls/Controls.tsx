import React, { useEffect, useState } from 'react';
import cx from 'classnames';
import { useSwiper } from 'swiper/react/swiper-react';
import { range } from 'lodash';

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
	const [activeIndex, setActiveIndex] = useState(0);
	const snapGrid = totalSlides / totalSlidesPerView;

	useEffect(() => {
		swiper.on('snapIndexChange', () => {
			// @ts-ignore
			setActiveIndex(swiper.snapIndex);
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
				{range(snapGrid).map((item) => (
					<div
						className={cx(style.controls__progressBar__point, {
							[style.controls__progressBar__point_active]: activeIndex === item,
						})}
						key={item}
					/>
				))}
			</div>
			<button
				disabled={activeIndex === snapGrid - 1}
				className={style.controls__buttonNext}
				onClick={handleClickNext}
			/>
		</div>
	);
};
