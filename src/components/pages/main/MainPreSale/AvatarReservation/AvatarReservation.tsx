import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/AvatarReservation/AvatarReservation.module.scss';

import block from './components/reservation-block.png';
// import eclipse from 'static/images/MainPage/pre-sale-eclipse/eclipse-round.svg';

// import { ReactComponent as TwitterIoon } from 'static/icons/Socials/dark/twitter.svg';

// import { langService } from 'services/LangService';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';

export const AvatarReservation: React.FC = () => {
	return (
		<section className={style.section} id={'avatar-reservation'}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.wrapper}>
					{/* <img src={eclipse} alt={''} className={style.eclipse} /> */}
					<div className={style.titleBlock}>
						<h1 className={cx(style.title, 'headline-semi-large-font')}>
							avatar reservation
						</h1>
						<p className={'body-font-20'}>
							Reserve your Avatar today and get your baby Avatar after minting the
							NFT. In 30 days your baby will grow into an adult with unique traits and
							personality.
						</p>
					</div>
					<div className={style.content}>
						<picture>
							<source srcSet={block} media="(min-width: 768px)" />
							<img src={block} alt="reservation" className={style.pogba} />
						</picture>
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
};
