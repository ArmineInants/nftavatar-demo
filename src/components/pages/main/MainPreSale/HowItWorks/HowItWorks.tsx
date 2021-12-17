import React from 'react';
// import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/HowItWorks/HowItWorks.module.scss';

import block from './components/white-block.svg';
import blockTablet from './components/white-block-tablet.svg';
import blockMobile from './components/white-block-mobile.svg';
import eclipse from 'static/images/MainPage/pre-sale-eclipse/eclipse-round.svg';

// import { langService } from 'services/LangService';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';

export const HowItWorks: React.FC = () => {
	return (
		<section className={style.section} id={'how-it-works'}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.outer}>
					<img src={eclipse} alt={''} className={style.eclipse} />
					<div className={style.wrapper}>
						<picture className={style.block}>
							<source srcSet={blockMobile} media="(max-width: 767px)" />
							<source srcSet={blockTablet} media="(max-width: 1279px)" />
							<img src={block} alt="reservation" className={style.avatarBox} loading={'lazy'} />
						</picture>
						<h1 className={style.title}>How it works</h1>
						<p>
							When you choose a digital identity for yourself, it’s quite logical, that you need to start from the beginning - find a baby avatar which you think resembles yourself. All the 20K Novatars are newborn babies. All of them are unique, with different facial features and expressions, race, color and nationality. The mechanics on the blockchain work in a way that newborn baby Avatars start aging after NFT minting. They age during the first 30 days, after which the baby Avatar turns into an adult Avatar, keeping some of the genes which were present at the start and developing new ones as well. 
						</p>
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
};
