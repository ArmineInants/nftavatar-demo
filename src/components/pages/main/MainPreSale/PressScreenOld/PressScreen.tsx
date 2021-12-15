import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/PressScreenOld/PressScreen.module.scss';

import yahooPng from 'static/images/MainPage/pre-sale-press/logo_yahoo.png';
import investingPng from 'static/images/MainPage/pre-sale-press/logo_investing.png';
import uTodayPng from 'static/images/MainPage/pre-sale-press/logo_utoday.png';
import coinCodexPng from 'static/images/MainPage/pre-sale-press/logo_coincodex.png';
import hodlPng from 'static/images/MainPage/pre-sale-press/logo_hodl.png';
import newsBtcPng from 'static/images/MainPage/pre-sale-press/logo_newsbtc.png';

import bloombergPng from 'static/images/MainPage/pre-sale-press/logo_bloomberg.png';
import marketsPng from 'static/images/MainPage/pre-sale-press/logo_markets.png';
import coinTelegraphPng from 'static/images/MainPage/pre-sale-press/logo_cointelegraph.png';
import beInCryptoPng from 'static/images/MainPage/pre-sale-press/logo_beincrypto.png';
import { langService } from 'services/LangService';

export const PressScreenOld: React.FC = () => {
	return (
		<section className={style.section}>
			<div className={style.pressWrapper}>
				<div className={style.titleWrapper}>
					<h2 className={cx(style.title, 'headline-medium-font', 'ravine-font-color')}>
						{langService.getTranslationByPath('preSale', 'MainPage', 'Press', 'title')}
					</h2>
				</div>
				<div className={style.box}>
					<div className={style.innerBox}>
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
									'https://www.investing.com/news/cryptocurrency-news/cryptodragons--the-real-dragons-of-the-nft-world-2655089'
								}
								rel="noreferrer"
							>
								<img src={investingPng} alt={'investing.com logo'} />
							</a>
							<a
								target={'_blank'}
								href={
									'https://www.bloomberg.com/press-releases/2021-10-22/cryptodragons-launches-its-metaverse-on-the-ethereum-blockchain'
								}
								rel="noreferrer"
							>
								<img src={bloombergPng} alt={'bloomberg logo'} />
							</a>
							<a
								target={'_blank'}
								href={
									'https://markets.businessinsider.com/news/stocks/cryptodragons-launches-its-metaverse-on-the-ethereum-blockchain-1030889212'
								}
								rel="noreferrer"
							>
								<img src={marketsPng} alt={'markets insider logo'} />
							</a>
							<a
								target={'_blank'}
								href={
									'https://cointelegraph.com/press-releases/cryptodragons-the-first-dna-evolved-nfts-are-here-to-revolutionize-the-industry'
								}
								rel="noreferrer"
							>
								<img src={coinTelegraphPng} alt={'coin telegraph logo'} />
							</a>
							<a
								target={'_blank'}
								href={
									'https://u.today/press-releases/cryptodragons-new-nft-dragons-metaverse-has-the-potential-to-become-a-new-nft-star'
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
							<a
								target={'_blank'}
								href={
									'https://ihodl.com/press-releases/2021-10-21/cryptodragons-why-new-dragon-metaverse-going-disrupt-ethereum-blockchain/'
								}
								rel="noreferrer"
							>
								<img src={hodlPng} alt={'hodl logo'} />
							</a>
							<a
								target={'_blank'}
								href={
									'https://www.newsbtc.com/press-releases/cryptodragons-a-unique-nft-project-with-entertainment-and-earning-elements/'
								}
								rel="noreferrer"
							>
								<img src={newsBtcPng} alt={'coinindex logo'} />
							</a>
							<a
								target={'_blank'}
								href={
									'https://beincrypto.com/cryptodragons-eggs-come-first-what-will-be-next/'
								}
								rel="noreferrer"
							>
								<img src={beInCryptoPng} alt={'Be In Crypto logo'} />
							</a>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};
