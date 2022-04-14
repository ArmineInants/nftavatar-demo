import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react/swiper-react';
import 'swiper/swiper-bundle.min.css';
import 'swiper/swiper.min.css';
import 'swiper/modules/navigation/navigation.min.css';
import 'swiper/modules/grid/grid.min.css';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { Button } from 'components/common/buttons/Button/Button';
import Image from 'components/common/Image';
import { isMobileWidth, isMobileOrTabletWidth } from 'utils/responsive';
import { PRESS } from 'constants/press';
import { Controls } from './Controls/Controls';
import styles from './PressAboutUs.module.scss';

export const PressAboutUs: React.FC = () => {
	const slidesPerView = isMobileOrTabletWidth() ? 2 : 4;

	const goToSite = (href: string) => () => {
		window.open(href, '_blank');
	};

	// @ts-ignore
	const Wrapper = ({ children }) =>
		isMobileOrTabletWidth() ? children : <ConstrainedBox>{children}</ConstrainedBox>;

	return (
		<section className={styles.section}>
			<Wrapper>
				<div className={styles.section__header} id={'pressAboutUs'}>
					<h1 className="headline-semi-large-font">Press about us</h1>
				</div>
				<div className={styles.pressCarousel}>
					<Swiper
						slidesPerView={isMobileOrTabletWidth() ? 'auto' : slidesPerView}
						slidesPerGroup={slidesPerView}
						className={styles.pressCarousel__swiper}
						spaceBetween={isMobileWidth() ? 12 : 24}
						speed={1000}
						cssMode={!isMobileOrTabletWidth()}
					>
						{PRESS.map((link, index) => (
							<SwiperSlide key={link.href} className={`${styles.swiperSlide} ${isMobileOrTabletWidth() && index === 0 ? styles.first : '' }`}>
								<div className={styles.swiperSlide__header}>
									<Image
										alt=""
										className={styles.swiperSlide__header__icon}
										style={link.bigStyle}
										desktop={link.icon}
										desktopWebp={link.iconWebp}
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
										width={isMobileWidth() ? 114 : 183}
									>
										see more
									</Button>
								</div>
							</SwiperSlide>
						))}
						<span slot="wrapper-end" className={styles.swiperEnd} />
						<Controls totalSlides={PRESS.length} totalSlidesPerView={slidesPerView} />
					</Swiper>
				</div>
			</Wrapper>
		</section>
	);
};
