import React, { useRef } from 'react';
import { Autoplay, Navigation } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react/swiper-react';
import 'swiper/swiper-bundle.min.css';
import 'swiper/swiper.min.css';
import 'swiper/modules/navigation/navigation.min.css';

import { isMobileWidth } from 'utils/responsive';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { PRESS } from 'constants/press';
import style from 'components/pages/main/MainPreSale/PressCarousel2/PressCarousel.module.scss';

export const PressCarousel: React.FC = () => {
	const navigationPrevRef = useRef(null);
	const navigationNextRef = useRef(null);
	// const swiperRef = useRef(null);
	//
	// useEffect(() => {
	// 	const interval = setInterval(() => {
	// 		// @ts-ignore
	// 		// console.log('swiperRef.current', swiperRef.current);
	// 		swiperRef.current?.slideNext();
	// 		// swiperRef.current?.slideReset();
	// 	}, 2500);
	//
	// 	return () => {
	// 		clearInterval(interval);
	// 	}
	// 	console.log('swiperRef.current', swiperRef.current);
	// }, []);

	return (
		<div className={style.pressCarousel}>
			<Swiper
				loop
				centeredSlides={!isMobileWidth()}
				slidesPerView={isMobileWidth() ? 2 : 'auto'}
				loopedSlides={20}
				navigation={{
					prevEl: navigationPrevRef.current,
					nextEl: navigationNextRef.current,
				}}
				onBeforeInit={(swiper) => {
					// @ts-ignore
					// swiperRef.current = swiper;
					// @ts-ignore
					swiper.params.navigation.prevEl = navigationPrevRef.current;
					// @ts-ignore
					swiper.params.navigation.nextEl = navigationNextRef.current;
				}}
				autoplay={{
					delay: 2500,
					disableOnInteraction: false,
					pauseOnMouseEnter: true,
					waitForTransition: true,
				}}
				className={style.pressCarousel__swiper}
				spaceBetween={24}
				modules={[Autoplay, Navigation]}
				cssMode
			>
				{PRESS.map((link) => (
					<SwiperSlide key={link.href} className={style.swiperSlide}>
						<a
							className={style.swiperSlide__content}
							href={link.href}
							target={'_blank'}
							rel="noreferrer"
						>
							<img
								className={style.swiperSlide__content__icon}
								alt=""
								src={link.icon}
								style={link.style}
							/>
						</a>
					</SwiperSlide>
				))}
				<ConstrainedBox
					wrapperClass={style.pressCarousel__swiper__controls}
					boxClass={style.pressCarousel__swiper__controlsBoxClass}
				>
					<div
						ref={navigationPrevRef}
						className={style.pressCarousel__swiper__controls__buttonPrev}
					/>
					<div
						ref={navigationNextRef}
						className={style.pressCarousel__swiper__controls__buttonNext}
					/>
				</ConstrainedBox>
			</Swiper>
		</div>
	);
};
