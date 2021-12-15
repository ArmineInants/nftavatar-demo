import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/PressScreen/PressScreen.module.scss';

import yahooPng from 'static/images/MainPage/pre-sale-press/logo_yahoo.png';
import investingPng from 'static/images/MainPage/pre-sale-press/logo_investing.png';
import ambCryptoPng from 'static/images/MainPage/pre-sale-press/logo_ambcrypto.png';
import coinQuoraPng from 'static/images/MainPage/pre-sale-press/logo_coinquora.png';
import uTodayPng from 'static/images/MainPage/pre-sale-press/logo_utoday.png';
import coinCodexPng from 'static/images/MainPage/pre-sale-press/logo_coincodex.png';
import { langService } from 'services/LangService';

export const PressScreen: React.FC = () => {
	return (
		<section className={style.section}>
			<div className={style.pressWrapper}>
				<div className={style.titleWrapper}>
					<h2 className={cx(style.title, 'headline-medium-font', 'ravine-font-color')}>
						{langService.getTranslationByPath('preSale', 'MainPage', 'Press', 'title')}
					</h2>
				</div>
				<div className={style.logoWrapper}>
					<a
						target={'_blank'}
						href={
							'https://finance.yahoo.com/news/cryptodragons-next-gen-nft-project-011400352.html'
						}
						rel="noreferrer"
					>
						<img src={yahooPng} alt={'Yahoo! finance logo'} />
					</a>
					<a
						target={'_blank'}
						href={
							'https://www.investing.com/news/cryptocurrency-news/cryptodragons--a-nextgen-nft-project-is-about-to-take-the-ethereum-blockchain-by-storm-2649590'
						}
						rel="noreferrer"
					>
						<img src={investingPng} alt={'investing.com logo'} />
					</a>
					<a
						target={'_blank'}
						href={
							'https://ambcrypto.com/cryptodragons-a-unique-ethereum-blockchain-based-nft-metaverse/'
						}
						rel="noreferrer"
					>
						<img src={ambCryptoPng} alt={'AMB Crypto logo'} />
					</a>
					<a
						target={'_blank'}
						href={
							'https://coinquora.com/cryptodragons-a-next-gen-nft-project-is-about-to-take-the-ethereum-blockchain-by-storm/'
						}
						rel="noreferrer"
					>
						<img src={coinQuoraPng} alt={'Coin Quora logo'} />
					</a>
					<a
						target={'_blank'}
						href={
							'https://u.today/press-releases/cryptodragons-new-nft-dragons-metaverse-has-the-potential-to-become-a-new-nft-star '
						}
						rel="noreferrer"
					>
						<img src={uTodayPng} alt={'Utoday logo logo'} />
					</a>
					<a
						target={'_blank'}
						href={
							'https://coincodex.com/article/12657/fresh-nft-cryptodragons-project-is-here-with-their-own-blockchain-dna/'
						}
						rel="noreferrer"
					>
						<img src={coinCodexPng} alt={'coinindex logo'} />
					</a>
				</div>
			</div>
		</section>
	);
};
