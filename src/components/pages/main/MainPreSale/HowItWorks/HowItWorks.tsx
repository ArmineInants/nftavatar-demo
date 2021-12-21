import React from 'react';
// import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/HowItWorks/HowItWorks.module.scss';

import block from './components/white-block.png';
import blockTablet from './components/white-block-tablet.png';
import blockMobile from './components/white-block-mobile.png';
// import eclipse from 'static/images/MainPage/pre-sale-eclipse/eclipse-round.svg';

// import { langService } from 'services/LangService';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';

export const HowItWorks: React.FC = () => {
	return (
		<section className={style.section} id={'how-it-works'}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.outer}>
					{/* <img src={eclipse} alt={''} className={style.eclipse} /> */}
					<div className={style.wrapper}>
						<picture className={style.block}>
							<source srcSet={blockMobile} media="(max-width: 767px)" />
							<source srcSet={blockTablet} media="(max-width: 1279px)" />
							<img src={block} alt="reservation" className={style.avatarBox} loading={'lazy'} />
						</picture>
						<h1 className={style.title}>How it works</h1>
						<p>
							When you choose a digital identity for yourself, it’s quite logical, that you need to start from the beginning - find a baby avatar which you think resembles yourself. All the 25K Novatars are newborn babies. All of them are unique, with different facial features and expressions, race, and color. The mechanics on the blockchain work in a way that the owner has a choice to either age its avatar into an adult or leave it as a newborn baby. In case of choosing the baby avatar to mature, it transforms into an adult avatar, keeping some of the genes, which were present at the start and developing new ones as well.
						</p>
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
};
