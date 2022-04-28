import React from 'react';
import 'swiper/swiper-bundle.min.css';
import 'swiper/swiper.min.css';
import 'swiper/modules/navigation/navigation.min.css';
import 'swiper/modules/grid/grid.min.css';

// import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { Button } from 'components/common/buttons/Button/Button';
import Image from 'components/common/Image';
import { isMobileWidth, isMobileOrTabletWidth } from 'utils/responsive';
import { PRESS } from 'constants/press';
import styles from './PressAboutUs.module.scss';
import { SwiperComponent } from 'components/common/Swiper/SwiperComponent';

export const PressAboutUs: React.FC = () => {
	const slidesPerView = isMobileOrTabletWidth() ? 2 : 4;

	const goToSite = (href: string) => () => {
		window.open(href, '_blank');
	};

	// @ts-ignore
	// const Wrapper = ({ children }) =>
	// 	isMobileOrTabletWidth() ? children : <ConstrainedBox>{children}</ConstrainedBox>;

	return (
		<section className={styles.section}>
			{/* <Wrapper> */}
				<div className={styles.section__header} id={'pressAboutUs'}>
					<h1 className="headline-semi-large-font">Press about us</h1>
				</div>
				<SwiperComponent
					slide={(i) => (
						<>
							<div className={styles.swiperSlide__header}>
								<Image
									alt=""
									className={styles.swiperSlide__header__icon}
									style={PRESS[i - 1].bigStyle}
									desktop={PRESS[i - 1].icon}
									desktopWebp={PRESS[i - 1].iconWebp}
								/>
							</div>
							<div className={styles.swiperSlide__content}>
								<div className={styles.swiperSlide__content__text}>
									{PRESS[i - 1].text}
								</div>
								<Button
									onClick={goToSite(PRESS[i - 1].href)}
									classNames={[styles.swiperSlide__content__button]}
									buttonType="transparent"
									size="small"
									heightToWidth={isMobileWidth() ? 'xhigh' : 'default'}
									width={isMobileWidth() ? 114 : 183}
								>
									see more
								</Button>
							</div>
						</>
					)}
					slideClass={styles.swiperSlide}
					swiperClass={styles.swiper}
					slidesPerView={slidesPerView}
					totalSlides={PRESS.length}
					spaceBetween={isMobileWidth() ? 12 : 24}
				/>
			{/* </Wrapper> */}
		</section>
	);
};
