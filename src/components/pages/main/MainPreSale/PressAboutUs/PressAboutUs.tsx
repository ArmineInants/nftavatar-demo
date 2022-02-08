import React from 'react';
import { Swiper, SwiperSlide } from "swiper/react/swiper-react";
import { Grid } from "swiper";
import "swiper/swiper-bundle.min.css";
import "swiper/swiper.min.css";
import "swiper/modules/navigation/navigation.min.css";
import "swiper/modules/grid/grid.min.css";

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { Button } from 'components/common/buttons/Button/Button';
import { isMobileOrTabletWidth, isMobileWidth } from 'utils/responsive';
import { PRESS } from 'constants/press';
import { Controls } from './Controls/Controls';
import style from './PressAboutUs.module.scss';

export const PressAboutUs: React.FC = () => {
	const slidesPerView = isMobileOrTabletWidth() ? 2 : 4;

	const goToSite = (href: string) => () => {
		window.open(href, '_blank');
	};

	let grid;
	if (isMobileOrTabletWidth()) {
		grid = {
			rows: 2
		};
	}

	return (
		<ConstrainedBox>
			<div className={style.pressCarousel}>
				<Swiper
					loop
					grid={grid}
					slidesPerView={slidesPerView}
					slidesPerGroup={slidesPerView}
					className={style.pressCarousel__swiper}
					spaceBetween={24}
					speed={1000}
					modules={isMobileOrTabletWidth() ? [Grid] : []}
				>
					{
						PRESS.map((link) => (
							<SwiperSlide key={link.href} className={style.swiperSlide}>
								<div className={style.swiperSlide__header}>
									<img
										className={style.swiperSlide__header__icon}
										alt=""
										src={link.icon}
									/>
								</div>
								<div className={style.swiperSlide__content}>
									<div className={style.swiperSlide__content__text}>
										{link.text}
									</div>
									<Button
										onClick={goToSite(link.href)}
										classNames={[style.swiperSlide__content__button]}
										buttonType="transparent"
										size="small"
										heightToWidth={isMobileWidth() ? 'xhigh' : 'default'}
										// widht={isMobileWidth() ? 148 : 168}
									>
										see more
									</Button>
								</div>
							</SwiperSlide>
						))
					}
					<Controls
						totalSlides={PRESS.length}
						slidesPerView={slidesPerView}
						totalSlidesPerView={4}
					/>
				</Swiper>
			</div>
		</ConstrainedBox>
	);
}
