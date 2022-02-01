import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/PressScreenCloud/PressScreen.module.scss';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';

import investingSvg from 'static/images/MainPage/pre-sale-press/logo_investing.svg';
import uTodaySvg from 'static/images/MainPage/pre-sale-press/logo_utoday.svg';
import coinCodexSvg from 'static/images/MainPage/pre-sale-press/logo_coincodex.svg';
import hodlSvg from 'static/images/MainPage/pre-sale-press/logo_ihodl.svg';
import thenewscryptoSvg from 'static/images/MainPage/pre-sale-press/logo_thenewscrypto.png';
import yahooLifestyleSvg from 'static/images/MainPage/pre-sale-press/logo_yahoo_lifestyle.svg';
import yahooMoneySvg from 'static/images/MainPage/pre-sale-press/logo_yahoo_money.svg';
import cryptoDailySvg from 'static/images/MainPage/pre-sale-press/logo_crypto_daily.svg';
import apnewsSvg from 'static/images/MainPage/pre-sale-press/logo_apnews.svg';
import coinspeakerSvg from 'static/images/MainPage/pre-sale-press/logo_coinspeaker.svg';

import newsBtcSvg from 'static/images/MainPage/pre-sale-press/logo_newsBTC.svg';
import yahooFinanceSvg from 'static/images/MainPage/pre-sale-press/logo_yahoo_finance.svg';
import usethebitcoinSvg from 'static/images/MainPage/pre-sale-press/logo_usethebitcoin.svg';
import ambcryptoSvg from 'static/images/MainPage/pre-sale-press/logo_ambcrypto.svg';
import blockonomiSvg from 'static/images/MainPage/pre-sale-press/logo_blockonomi.png';
import coingapeSvg from 'static/images/MainPage/pre-sale-press/logo_coingape.svg';
import yahooNewsSvg from 'static/images/MainPage/pre-sale-press/logo_yahoo_news.svg';
import bitcoinistSvg from 'static/images/MainPage/pre-sale-press/logo_bitcoinist.svg';
import coinquoraSvg from 'static/images/MainPage/pre-sale-press/logo_coinquora.svg';
import bitcoinSvg from 'static/images/MainPage/pre-sale-press/logo_bitcoin.png';
import dailycryptopostSvg from 'static/images/MainPage/pre-sale-press/logo_dailycryptopost.png';
import btcmanagerSvg from 'static/images/MainPage/pre-sale-press/logo_btcmanager.svg';
import thecapitalSvg from 'static/images/MainPage/pre-sale-press/logo_thecapital.png';

import coinpediaSvg from 'static/images/MainPage/pre-sale-press/logo_coinpedia.png';
import thebitcoinnewsSvg from 'static/images/MainPage/pre-sale-press/logo_thebitcoinnews.png';

import bloombergSvg from 'static/images/MainPage/pre-sale-press/logo_bloomberg.svg';
import marketsSvg from 'static/images/MainPage/pre-sale-press/logo_markets.svg';
import coinTelegraphSvg from 'static/images/MainPage/pre-sale-press/logo_cointelegraph.svg';
import beInCryptoSvg from 'static/images/MainPage/pre-sale-press/logo_beincrypto.svg';
import entrepreneurSvg from 'static/images/MainPage/pre-sale-press/logo_entrepreneur.svg';
import { langService } from 'services/LangService';

export const PressScreenCloud: React.FC = () => {
	return (
		<section className={style.section}>
			<ConstrainedBox>
				<div className={style.pressWrapper}>
					<div className={style.titleWrapper}>
						<h2
							className={cx(style.title, 'headline-medium-font', 'ravine-font-color')}
						>
							{langService.getTranslationByPath(
								'preSale',
								'MainPage',
								'Press',
								'title'
							)}
						</h2>
					</div>
					<div className={style.logoWrapper}>
						<a
							target={'_blank'}
							href={'https://www.entrepreneur.com/article/397878'}
							rel="noreferrer"
							className={style.entrepreneurSvg}
						>
							<img src={entrepreneurSvg} alt={'entrepreneur'} />
						</a>
						<a
							target={'_blank'}
							href={
								'https://cointelegraph.com/news/nifty-news-madworld-partners-with-xtreme-pong-for-nft-drop-cryptoNovatars-nfts-sell-out-in-10-seconds-and-beeple-collector-buys-rare-pepe-meme-nft-for-500k'
							}
							rel="noreferrer"
							className={style.coinTelegraphSvg}
						>
							<img
								loading="lazy"
								src={coinTelegraphSvg}
								alt={'coin telegraph logo'}
							/>
						</a>
						<a
							target={'_blank'}
							href={
								'https://money.yahoo.com/news/cryptoNovatars-legendary-novatar-sold-35-214500406.html'
							}
							rel="noreferrer"
							className={style.yahooMoneySvg}
						>
							<img loading="lazy" src={yahooMoneySvg} alt={'Yahoo Money'} />
						</a>
						<a
							target={'_blank'}
							href={
								'https://coincodex.com/article/12657/fresh-nft-cryptoNovatars-project-is-here-with-their-own-blockchain-dna/'
							}
							rel="noreferrer"
							className={style.coinCodexSvg}
						>
							<img loading="lazy" src={coinCodexSvg} alt={'coinindex logo'} />
						</a>
						<a
							target={'_blank'}
							href={
								'https://thenewscrypto.com/cryptoNovatars-when-technology-meets-art/'
							}
							rel="noreferrer"
							className={style.thenewscryptoSvg}
						>
							<img
								loading="lazy"
								src={thenewscryptoSvg}
								alt={'the news crypto logo'}
							/>
						</a>
						<a
							target={'_blank'}
							href={
								'https://www.investing.com/news/cryptocurrency-news/nft-world-records-cryptoNovatars-sold-out-500-novatars-in-its-primary-presale-in-he-winkling-of-n-ye-2672008'
							}
							rel="noreferrer"
							className={style.investingSvg}
						>
							<img loading="lazy" src={investingSvg} alt={'investing.com logo'} />
						</a>
						<a
							target={'_blank'}
							href={
								'https://www.bloomberg.com/press-releases/2021-11-07/cryptoNovatars-legendary-novatar-sold-for-35-eth-in-seconds-during-primary-sale'
							}
							rel="noreferrer"
							className={style.bloombergSvg}
						>
							<img loading="lazy" src={bloombergSvg} alt={'bloomberg logo'} />
						</a>
						<a
							target={'_blank'}
							href={
								'https://cryptodaily.co.uk/2021/11/cryptoNovatars-successfully-sold-out'
							}
							rel="noreferrer"
							className={style.cryptoDailySvg}
						>
							<img loading="lazy" src={cryptoDailySvg} alt={'crypto daily logo'} />
						</a>
						<a
							target={'_blank'}
							href={
								'https://markets.businessinsider.com/news/stocks/cryptoNovatars-creates-history-35-eth-worth-nft-legendary-novatar-sold-out-in-a-flash-1030945088'
							}
							rel="noreferrer"
							className={style.marketsSvg}
						>
							<img loading="lazy" src={marketsSvg} alt={'markets insider logo'} />
						</a>
						<a
							target={'_blank'}
							href={
								'https://markets.businessinsider.com/news/stocks/cryptoNovatars-launches-its-metaverse-on-the-ethereum-blockchain-1030889212'
							}
							rel="noreferrer"
							className={style.coinspeakerSvg}
						>
							<img loading="lazy" src={coinspeakerSvg} alt={'coinspeaker logo'} />
						</a>
						<a
							target={'_blank'}
							href={
								'https://style.yahoo.com/cryptoNovatars-next-gen-nft-project-011400352.html'
							}
							rel="noreferrer"
							className={style.yahooLifestyleSvg}
						>
							<img
								loading="lazy"
								src={yahooLifestyleSvg}
								alt={'yahoo lifestyle logo'}
							/>
						</a>
						<a
							target={'_blank'}
							href={
								'https://www.newsbtc.com/news/company/legendary-Novatars-and-499-more-nft-novatars-sold-out-in-no-time/'
							}
							rel="noreferrer"
							className={style.newsBtcSvg}
						>
							<img loading="lazy" src={newsBtcSvg} alt={'news Btc logo'} />
						</a>
						<a
							target={'_blank'}
							href={
								'https://ihodl.com/press-releases/2021-10-21/cryptoNovatars-why-new-Novatar-metaverse-going-disrupt-ethereum-blockchain/'
							}
							rel="noreferrer"
							className={style.hodlSvg}
						>
							<img loading="lazy" src={hodlSvg} alt={'ihodl logo'} />
						</a>
						<a
							target={'_blank'}
							href={
								'https://apnews.com/article/technology-blockchain-2a78d6b0477574b8de4fbfd67d7f682e'
							}
							rel="noreferrer"
							className={style.apnewsSvg}
						>
							<img loading="lazy" src={apnewsSvg} alt={'AP news logo'} />
						</a>
						<a
							target={'_blank'}
							href={
								'https://finance.yahoo.com/news/cryptoNovatars-legendary-novatar-sold-35-214500406.html'
							}
							rel="noreferrer"
							className={style.yahooFinanceSvg}
						>
							<img loading="lazy" src={yahooFinanceSvg} alt={'Yahoo! finance logo'} />
						</a>
						<a
							target={'_blank'}
							href={'https://usethebitcoin.com/5-ambitious-nft-releases-of-2021/'}
							rel="noreferrer"
							className={style.usethebitcoinSvg}
						>
							<img
								loading="lazy"
								src={usethebitcoinSvg}
								alt={'use the bitcoin logo'}
							/>
						</a>
						<a
							target={'_blank'}
							href={
								'https://ambcrypto.com/cryptoNovatars-a-unique-ethereum-blockchain-based-nft-metaverse/'
							}
							rel="noreferrer"
							className={style.ambcryptoSvg}
						>
							<img loading="lazy" src={ambcryptoSvg} alt={'amb crypto logo'} />
						</a>
						<a
							target={'_blank'}
							href={'https://blockonomi.com/3-upcoming-nft-mints-of-2021/'}
							rel="noreferrer"
							className={style.blockonomiSvg}
						>
							<img loading="lazy" src={blockonomiSvg} alt={'blockonomi logo'} />
						</a>
						<a
							target={'_blank'}
							href={
								'https://coingape.com/cryptoNovatars-users-can-earn-by-holding-an-nft-Novatar/'
							}
							rel="noreferrer"
							className={style.coingapeSvg}
						>
							<img loading="lazy" src={coingapeSvg} alt={'coingape logo'} />
						</a>
						<a
							target={'_blank'}
							href={
								'https://news.bitcoin.com/cryptoNovatars-introduces-a-world-class-blockchain-dna-project/'
							}
							rel="noreferrer"
							className={style.bitcoinSvg}
						>
							<img loading="lazy" src={bitcoinSvg} alt={'bitcoin logo'} />
						</a>
						<a
							target={'_blank'}
							href={
								'https://news.yahoo.com/cryptoNovatars-next-gen-nft-project-011400352.html'
							}
							rel="noreferrer"
							className={style.yahooNewsSvg}
						>
							<img loading="lazy" src={yahooNewsSvg} alt={'yahoo News logo'} />
						</a>
						<a
							target={'_blank'}
							href={
								'https://bitcoinist.com/legendary-Novatar-nft-novatar-sold-out-in-10-seconds-during-primary-sale/'
							}
							rel="noreferrer"
							className={style.bitcoinistSvg}
						>
							<img loading="lazy" src={bitcoinistSvg} alt={'bitcoinist logo'} />
						</a>
						<a
							target={'_blank'}
							href={
								'https://beincrypto.com/cryptoNovatars-novatars-come-first-what-will-be-next/'
							}
							rel="noreferrer"
							className={style.beInCryptoSvg}
						>
							<img loading="lazy" src={beInCryptoSvg} alt={'Be In Crypto logo'} />
						</a>
						<a
							target={'_blank'}
							href={
								'https://coinquora.com/cryptoNovatars-the-real-Novatars-of-the-nft-world/'
							}
							rel="noreferrer"
							className={style.coinquoraSvg}
						>
							<img loading="lazy" src={coinquoraSvg} alt={'coinquora logo'} />
						</a>
						<a
							target={'_blank'}
							href={
								'https://dailycryptopost.com/cryptoNovatars-offers-10000-limited-unique-novatar-nft-collection//'
							}
							rel="noreferrer"
							className={style.dailycryptopostSvg}
						>
							<img
								loading="lazy"
								src={dailycryptopostSvg}
								alt={'daily cryptopost logo'}
							/>
						</a>
						<a
							target={'_blank'}
							href={
								'https://btcmanager.com/cryptoNovatars-nft-project-blockchain-dna/'
							}
							rel="noreferrer"
							className={style.btcmanagerSvg}
						>
							<img loading="lazy" src={btcmanagerSvg} alt={'btc manager logo'} />
						</a>
						<a
							target={'_blank'}
							href={
								'https://thecapital.io/article/cryptoNovatars-the-idea-behind-the-blockchain-dna-and-the-Novatar-battles-MnXBO6MU3FaboScjL73'
							}
							rel="noreferrer"
							className={style.thecapitalSvg}
						>
							<img loading="lazy" src={thecapitalSvg} alt={'the capital logo'} />
						</a>
						<a
							target={'_blank'}
							href={
								'https://coinpedia.org/news/nft-Novatar-metaverse-interview-with-cryptoNovatars/'
							}
							rel="noreferrer"
							className={style.coinpediaSvg}
						>
							<img loading="lazy" src={coinpediaSvg} alt={'coinpedia logo'} />
						</a>
						<a
							target={'_blank'}
							href={
								'https://u.today/press-releases/cryptoNovatars-new-nft-Novatars-metaverse-has-the-potential-to-become-a-new-nft-star'
							}
							rel="noreferrer"
							className={style.uTodaySvg}
						>
							<img loading="lazy" src={uTodaySvg} alt={'Utoday logo logo'} />
						</a>
						<a
							target={'_blank'}
							href={
								'https://thebitcoinnews.com/will-cryptoNovatars-become-nft-game-changers/'
							}
							rel="noreferrer"
							className={style.thebitcoinnewsSvg}
						>
							<img
								loading="lazy"
								src={thebitcoinnewsSvg}
								alt={'the bitcoin news logo'}
							/>
						</a>
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
};
