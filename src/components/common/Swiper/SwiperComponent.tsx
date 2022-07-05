import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react/swiper-react';
import 'swiper/swiper-bundle.min.css';
import 'swiper/swiper.min.css';
import 'swiper/modules/navigation/navigation.min.css';
import 'swiper/modules/grid/grid.min.css';

import { isMobileWidth, isMobileOrTabletWidth } from 'utils/responsive';
import { Controls } from './Controls/Controls';
import styles from './SwiperComponent.module.scss';
import cx from 'classnames';
import range from 'lodash/range';

interface ISwiperProps {
	slide: (i: number) => React.ReactNode;
	slidesPerView?: number;
	totalSlides: number;
	spaceBetween?: number;
	slideClass?: string;
	swiperClass?: string;
}

export const SwiperComponent: React.FC<ISwiperProps> = ({
	slide,
	slidesPerView = isMobileOrTabletWidth() ? 2 : 4,
	totalSlides,
	spaceBetween = isMobileWidth() ? 12 : 24,
	slideClass,
	swiperClass,
}) => {

	return (
		<div className={styles.swiperWrapper}>
			<Swiper
				slidesPerView={isMobileOrTabletWidth() ? 'auto' : slidesPerView}
				slidesPerGroup={slidesPerView}
				className={cx(styles.swiper, swiperClass)}
				spaceBetween={spaceBetween}
				speed={1000}
				cssMode={!isMobileOrTabletWidth()}
			>
				{range(1, totalSlides + 1).map((item) => (
					<SwiperSlide key={item} className={cx(styles.swiperSlide, !!isMobileOrTabletWidth() && item === 1 && styles.first, slideClass)}>
						{slide(item)}
					</SwiperSlide>
				))}
				<span slot="wrapper-end" className={styles.swiperEnd} />
				<Controls totalSlides={totalSlides} totalSlidesPerView={slidesPerView} />
			</Swiper>
		</div>
	);
};
