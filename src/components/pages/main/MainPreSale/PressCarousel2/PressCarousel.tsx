import React, { useRef, useEffect } from 'react';
import { Autoplay, Navigation } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react/swiper-react';
import { throttle } from 'lodash';
import 'swiper/swiper-bundle.min.css';
import 'swiper/swiper.min.css';
import 'swiper/modules/navigation/navigation.min.css';

import { isMobileWidth, isMobileOrTablet } from 'utils/responsive';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import Image from 'components/common/Image';
import { PRESS } from 'constants/press';

import style from './PressCarousel.module.scss';

const delay = 2500;

export const PressCarousel: React.FC = () => {
	const navigationPrevRef = useRef(null);
	const navigationNextRef = useRef(null);
	const customScroller = useRef<HTMLDivElement>(null);

	const getFakeSlideWidth = () => {
		if (customScroller.current) {
			const fakeSlide = customScroller.current.firstElementChild as HTMLDivElement;
			return fakeSlide.clientWidth + fakeSlide.offsetLeft;
		}

		return 0;
	};

	useEffect(() => {
		let fakeSlideWidth = 0;
		let interval: NodeJS.Timeout;
		let isHover = false;

		const handleScroll = throttle(() => {
			if (customScroller.current) {
				const { scrollLeft, scrollWidth, clientWidth } = customScroller.current;
				// console.log('customScroller.current', customScroller);
				// console.log('scrollLeft = ', scrollLeft);
				// console.log('scrollLeft + clientWidth = ', scrollLeft + clientWidth);
				// console.log('scrollWidth = ', customScroller.current.scrollWidth);

				if (scrollLeft + clientWidth >= scrollWidth) {
					customScroller.current.scrollTo(fakeSlideWidth, 0);
				}

				if (scrollLeft <= fakeSlideWidth - 10) {
					customScroller.current.scrollTo(scrollWidth - clientWidth, 0);
				}
			}
		}, 100);

		if (customScroller.current) {
			fakeSlideWidth = getFakeSlideWidth();
			customScroller.current.scrollTo(fakeSlideWidth, 0);
			customScroller.current.addEventListener('scroll', handleScroll);
			customScroller.current.addEventListener(
				'mouseenter',
				() => {
					isHover = true;
				},
				false
			);
			customScroller.current.addEventListener(
				'mouseleave',
				() => {
					isHover = false;
				},
				false
			);

			interval = setInterval(() => {
				if (!isHover) {
					customScroller.current?.scrollTo({
						top: 0,
						left: customScroller.current.scrollLeft + fakeSlideWidth,
						behavior: 'smooth',
					});
				}
			}, delay);
		}

		return () => {
			if (customScroller.current) {
				customScroller.current.removeEventListener('scroll', handleScroll);
			}
			clearInterval(interval);
		};
	}, []);

	const prevSlide = () => {
		const fakeSlideWidth = getFakeSlideWidth();
		if (customScroller.current) {
			const nexLeft = customScroller.current.scrollLeft - fakeSlideWidth;
			if (nexLeft > 0) {
				customScroller.current.scrollTo({
					top: 0,
					left: nexLeft,
					behavior: 'smooth',
				});
			} else {
				customScroller.current.scrollTo(
					customScroller.current.scrollWidth - customScroller.current.clientWidth,
					0
				);
			}
		}
	};
	const nextSlide = () => {
		const fakeSlideWidth = getFakeSlideWidth();
		customScroller.current?.scrollTo({
			top: 0,
			left: customScroller.current.scrollLeft + fakeSlideWidth,
			behavior: 'smooth',
		});
	};

	return (
		<div className={style.pressCarousel}>
			{isMobileOrTablet() ? (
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
						swiper.params.navigation.prevEl = navigationPrevRef.current;
						// @ts-ignore
						swiper.params.navigation.nextEl = navigationNextRef.current;
					}}
					autoplay={{
						delay,
						disableOnInteraction: false,
						pauseOnMouseEnter: true,
						waitForTransition: true,
					}}
					className={style.pressCarousel__swiper}
					spaceBetween={24}
					modules={[Autoplay, Navigation]}
				>
					{PRESS.map((link) => (
						<SwiperSlide key={link.href} className={style.swiperSlide}>
							<a
								className={style.swiperSlide__content}
								href={link.href}
								target={'_blank'}
								rel="noreferrer"
							>
								<Image
									alt=""
									className={style.swiperSlide__content__icon}
									style={link.style}
									desktop={link.icon}
									desktopWebp={link.iconWebp}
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
			) : (
				<div className={style.pressCarousel__custom} ref={customScroller}>
					<div className={style.pressCarousel__custom__fakeSlide} />
					{PRESS.map((link) => (
						<div key={link.href} className={style.pressCarousel__custom__slide}>
							<a
								className={style.swiperSlide__content}
								href={link.href}
								target={'_blank'}
								rel="noreferrer"
							>
								<Image
									alt=""
									className={style.swiperSlide__content__icon}
									style={link.style}
									desktop={link.icon}
									desktopWebp={link.iconWebp}
								/>
							</a>
						</div>
					))}
					<ConstrainedBox
						wrapperClass={style.pressCarousel__swiper__controls}
						boxClass={style.pressCarousel__swiper__controlsBoxClass}
					>
						<div
							ref={navigationPrevRef}
							className={style.pressCarousel__swiper__controls__buttonPrev}
							onClick={prevSlide}
						/>
						<div
							ref={navigationNextRef}
							className={style.pressCarousel__swiper__controls__buttonNext}
							onClick={nextSlide}
						/>
					</ConstrainedBox>
				</div>
			)}
		</div>
	);
};
