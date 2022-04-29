import React from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';
import style from 'components/pages/main/MainPreSale/Gallery/List.module.scss';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';

import { SwiperSemiConstrained } from 'components/common/Swiper/SwiperSemiConstrained';
import { isMobileOrTabletWidth } from 'utils/responsive';
import { AvatarCard } from 'components/novatar/NovatarStubCardScroller/AvatarCard';

export const Gallery: React.FC = observer(() => {
	return (
		<section className={cx(style.mainSection, style.section)}>
			<ConstrainedBox>
				<h1 className={cx(style.title, 'headline-semi-large-font')}>Gallery</h1>
			</ConstrainedBox>
			<SwiperSemiConstrained
				cardCount={16}
				pointsCount={5}
				slidesPerView={isMobileOrTabletWidth() ? 1 : 2}
				spaceBetween={isMobileOrTabletWidth() ? 12 : 24}
				slide={(i) => (
					<AvatarCard
						skin={i}
						key={i}
						id={i}
						className={style.sliderItem}
						children
					/>
				)}
				className={style.novatarList}
			/>
			<div id="web3" />
			<div className={style.adultBlock}>
				<h1 className={cx(style.adultTitle, 'headline-semi-large-font')}>Choose Your <br className={'show-tablet'} />Web3 identity</h1>
				<SwiperSemiConstrained
					cardCount={42}
					pointsCount={5}
					slidesPerView={isMobileOrTabletWidth() ? 1 : 2}
					spaceBetween={isMobileOrTabletWidth() ? 12 : 24}
					slide={(i) => (
						<AvatarCard
							skin={i}
							key={i}
							id={i}
							className={style.sliderItem}
						/>
					)}
					className={style.swiperSection}
				/>
			</div>
		</section>
	);
});
