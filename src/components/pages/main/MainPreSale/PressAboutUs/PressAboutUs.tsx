import React from 'react';
import { Swiper, SwiperSlide } from "swiper/react/swiper-react";
import { Grid } from "swiper";
import cx from 'classnames';
import "swiper/swiper-bundle.min.css";
import "swiper/swiper.min.css";
import "swiper/modules/navigation/navigation.min.css";
import "swiper/modules/grid/grid.min.css";

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { Button } from 'components/common/buttons/Button/Button';
import { isMobileOrTabletWidth, isMobileWidth } from 'utils/responsive';
import { PRESS } from 'constants/press';
import { Controls } from './Controls/Controls';
import styles from './PressAboutUs.module.scss';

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
		<section className={styles.section}>
			<ConstrainedBox>
				<div className={styles.section__header} id={'pressAboutUs'}>
					<h1 className={cx(styles.section__header__title, 'headline-semi-large-font')}>
						Press about us
					</h1>
				</div>
				<div className={styles.pressCarousel}>
					<Swiper
						grid={grid}
						slidesPerView={slidesPerView}
						slidesPerGroup={slidesPerView}
						className={styles.pressCarousel__swiper}
						spaceBetween={24}
						speed={1000}
						modules={isMobileOrTabletWidth() ? [Grid] : []}
						cssMode
					>
						{
							PRESS.map((link) => (
								<SwiperSlide key={link.href} className={styles.swiperSlide}>
									<div className={styles.swiperSlide__header}>
										<img
											className={styles.swiperSlide__header__icon}
											alt=""
											src={link.icon}
										/>
									</div>
									<div className={styles.swiperSlide__content}>
										<div className={styles.swiperSlide__content__text}>
											{link.text}
										</div>
										<Button
											onClick={goToSite(link.href)}
											classNames={[styles.swiperSlide__content__button]}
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
		</section>
	);
}
