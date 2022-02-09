import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

import style from 'components/pages/main/MainPreSale/PressCarousel/PressCarousel.module.scss';
import { useWindowDimensions } from 'hooks/useWindowDimensions';

import yahooSvg from 'static/images/MainPage/pre-sale-press/logo_yahoo_finance.svg';
import investingSvg from 'static/images/MainPage/pre-sale-press/logo_investing.svg';
import uTodaySvg from 'static/images/MainPage/pre-sale-press/logo_utoday.svg';
import bloombergSvg from 'static/images/MainPage/pre-sale-press/logo_bloomberg.svg';
import marketsSvg from 'static/images/MainPage/pre-sale-press/logo_markets.svg';
import coinTelegraphSvg from 'static/images/MainPage/pre-sale-press/logo_cointelegraph.svg';
import newsBtcSvg from 'static/images/MainPage/pre-sale-press/logo_newsBTC.svg';
import beInCryptoSvg from 'static/images/MainPage/pre-sale-press/logo_beincrypto.svg';

import apnewsSvg from 'static/images/MainPage/pre-sale-press/logo_apnews.svg';
import ambcryptoSvg from 'static/images/MainPage/pre-sale-press/logo_ambcrypto.svg';
import bitcoinSvg from 'static/images/MainPage/pre-sale-press/logo_bitcoin.png';
import cryptoDailySvg from 'static/images/MainPage/pre-sale-press/logo_crypto_daily.svg';
import bitcoinistSvg from 'static/images/MainPage/pre-sale-press/logo_bitcoinist.svg';
import coingapeSvg from 'static/images/MainPage/pre-sale-press/logo_coingape.svg';
import yahooMoneySvg from 'static/images/MainPage/pre-sale-press/logo_yahoo_money.svg';
import nasdaqSvg from 'static/images/MainPage/pre-sale-press/logo_nasdaq.svg';
import benzingaSvg from 'static/images/MainPage/pre-sale-press/logo_benzinga.svg';
import digitaljournalSvg from 'static/images/MainPage/pre-sale-press/logo_digitaljournal.svg';
import entrepreneurSvg from 'static/images/MainPage/pre-sale-press/logo_entrepreneur.svg';

import cryptocurrencySvg from 'static/images/MainPage/pre-sale-press/logo_cryptocurrency.svg';
import yahooSportsSvg from 'static/images/MainPage/pre-sale-press/logo_yahoo_sports.svg';
import theguardianSvg from 'static/images/MainPage/pre-sale-press/logo_theguardian.svg';
import sydneynewstodaySvg from 'static/images/MainPage/pre-sale-press/logo_sydneynewstoday.svg';
import football365Svg from 'static/images/MainPage/pre-sale-press/logo_football365.svg';
import theTimesSvg from 'static/images/MainPage/pre-sale-press/logo_thetimes.svg';

const logoLinks = [
	<a
			target={'_blank'}
			href={
				'https://www.thetimes.co.uk/article/premier-league-to-investigate-growing-links-between-clubs-and-cryptocurrency-firms-7pjm7hm5b'
			}
			rel="noreferrer"
	>
		<img src={theTimesSvg} alt={'the Times'} />
	</a>,
	<a
			target={'_blank'}
			href={
				'https://www.theguardian.com/football/blog/2021/nov/18/here-be-cryptoNovatars-what-is-paul-pogba-selling-and-should-we-be-wary'
			}
			rel="noreferrer"
	>
		<img src={theguardianSvg} alt={'the guardian'} />
	</a>,
	<a target={'_blank'} href={'https://www.entrepreneur.com/article/397878'} rel="noreferrer">
		<img src={entrepreneurSvg} alt={'entrepreneur'} />
	</a>,
	<a
			target={'_blank'}
			href={
				'https://www.bloomberg.com/press-releases/2021-11-07/cryptoNovatars-legendary-novatar-sold-for-35-eth-in-seconds-during-primary-sale'
			}
			rel="noreferrer"
	>
		<img src={bloombergSvg} alt={'bloomberg logo'} />
	</a>,
	<a
			target={'_blank'}
			href={
				'https://cointelegraph.com/news/nifty-news-2-5m-virtual-land-sale-metasoccer-raises-2-2m-cryptoNovatars-get-novatar-cited'
			}
			rel="noreferrer"
	>
		<img src={coinTelegraphSvg} alt={'coin telegraph logo'} />
	</a>,
	<a
			target={'_blank'}
			href={
				'https://finance.yahoo.com/news/cryptoNovatars-legendary-Novatar-novatar-sold-160000886.html'
			}
			rel="noreferrer"
	>
		<img src={yahooSvg} alt={'Yahoo! finance logo'} />
	</a>,
	<a
			target={'_blank'}
			href={'https://apnews.com/article/technology-blockchain-2a78d6b0477574b8de4fbfd67d7f682e'}
			rel="noreferrer"
	>
		<img src={apnewsSvg} alt={'AP news logo'} />
	</a>,
	<a
			target={'_blank'}
			href={
				'https://markets.businessinsider.com/news/stocks/cryptoNovatars-creates-history-35-eth-worth-nft-legendary-novatar-sold-out-in-a-flash-1030945088'
			}
			rel="noreferrer"
	>
		<img src={marketsSvg} alt={'markets insider logo'} />
	</a>,
	<a
			target={'_blank'}
			href={
				'https://www.investing.com/news/cryptocurrency-news/nft-world-records-cryptoNovatars-sold-out-500-novatars-in-its-primary-presale-in-he-winkling-of-n-ye-2672008'
			}
			rel="noreferrer"
	>
		<img src={investingSvg} alt={'investing.com logo'} />
	</a>,
	<a
			target={'_blank'}
			href={'https://beincrypto.com/cryptoNovatars-novatars-come-first-what-will-be-next/'}
			rel="noreferrer"
	>
		<img src={beInCryptoSvg} alt={'Be In Crypto logo'} />
	</a>,
	<a
			target={'_blank'}
			href={
				'https://ambcrypto.com/cryptoNovatars-a-unique-ethereum-blockchain-based-nft-metaverse/'
			}
			rel="noreferrer"
	>
		<img src={ambcryptoSvg} alt={'amb crypto logo'} />
	</a>,
	<a
			target={'_blank'}
			href={
				'https://www.newsbtc.com/news/company/legendary-Novatars-and-499-more-nft-novatars-sold-out-in-no-time/'
			}
			rel="noreferrer"
	>
		<img src={newsBtcSvg} alt={'News BTC logo'} />
	</a>,
	<a
			target={'_blank'}
			href={
				'https://news.bitcoin.com/cryptoNovatars-introduces-a-world-class-blockchain-dna-project/'
			}
			rel="noreferrer"
	>
		<img src={bitcoinSvg} alt={'bitcoin logo'} />
	</a>,
	<a
			target={'_blank'}
			href={'https://cryptodaily.co.uk/2021/11/cryptoNovatars-successfully-sold-out'}
			rel="noreferrer"
	>
		<img src={cryptoDailySvg} alt={'crypto daily logo'} />
	</a>,
	<a
			target={'_blank'}
			href={
				'https://bitcoinist.com/legendary-Novatar-nft-novatar-sold-out-in-10-seconds-during-primary-sale/'
			}
			rel="noreferrer"
	>
		<img src={bitcoinistSvg} alt={'Bitcoinist logo'} />
	</a>,
	<a
			target={'_blank'}
			href={'https://coingape.com/cryptoNovatars-users-can-earn-by-holding-an-nft-Novatar/'}
			rel="noreferrer"
	>
		<img src={coingapeSvg} alt={'Coingape logo'} />
	</a>,
	<a
			target={'_blank'}
			href={
				'https://u.today/cryptoNovatars-nft-ecosystem-introduces-its-ai-generated-collections-details-2'
			}
			rel="noreferrer"
	>
		<img src={uTodaySvg} alt={'Utoday logo'} />
	</a>,
	<a
			target={'_blank'}
			href={
				'https://money.yahoo.com/news/cryptoNovatars-legendary-novatar-sold-35-214500406.html'
			}
			rel="noreferrer"
	>
		<img src={yahooMoneySvg} alt={'Yahoo Money'} />
	</a>,
	<a
			target={'_blank'}
			href={
				'https://www.nasdaq.com/press-release/cryptoNovatars-legendary-novatar-sold-for-35-eth-in-seconds-during-primary-sale-2021-11-07'
			}
			rel="noreferrer"
	>
		<img src={nasdaqSvg} alt={'nasdaq'} />
	</a>,
	<a
			target={'_blank'}
			href={
				'https://www.benzinga.com/pressreleases/21/11/23944009/cryptoNovatars-legendary-novatar-sold-for-35-eth-in-seconds-during-primary-sale'
			}
			rel="noreferrer"
	>
		<img src={benzingaSvg} alt={'benzinga'} />
	</a>,
	<a
			target={'_blank'}
			href={
				'https://www.digitaljournal.com/pr/cryptoNovatars-legendary-novatar-sold-for-35-eth-in-seconds-during-primary-sale'
			}
			rel="noreferrer"
	>
		<img src={digitaljournalSvg} alt={'Digital journal'} />
	</a>,
	<a
			target={'_blank'}
			href={
				'https://cryptocurrency.com.tr/here-be-cryptoNovatars-what-is-paul-pogba-selling-and-should-we-be-wary-22988'
			}
			rel="noreferrer"
	>
		<img src={cryptocurrencySvg} alt={'cryptocurrency logo'} />
	</a>,
	<a
			target={'_blank'}
			href={
				'https://uk.sports.yahoo.com/news/cryptoNovatars-paul-pogba-selling-wary-200014771.html'
			}
			rel="noreferrer"
	>
		<img src={yahooSportsSvg} alt={'Yahoo Sports'} />
	</a>,
	<a
			target={'_blank'}
			href={
				'https://sydneynewstoday.com/cryptoNovatarsden-what-does-paul-pogba-sell-soccer/430191/'
			}
			rel="noreferrer"
	>
		<img src={sydneynewstodaySvg} alt={'sydney news today'} />
	</a>,
	<a
			target={'_blank'}
			href={
				'https://www.football365.com/news/opinion-premier-league-clubs-should-tread-carefully-with-crypto-currency-paul-pogba'
			}
			rel="noreferrer"
	>
		<img src={football365Svg} alt={'football 365'} />
	</a>,
];

export const PressCarousel: React.FC = () => {
	const { width } = useWindowDimensions();

	const settings = {
		infinite: true,
		speed: 3000,
		slidesToShow: width > 1440 ? 6 : 5,
		slidesToScroll: 3,
		autoplay: true,
		pauseOnHover: true,
		arrows: false,
		autoplaySpeed: 2500,
		// centerMode: true,
		centerPadding: '0px',
	};

	return (
			<div className={style.carouselWrapper}>
				{width < 1280 ? (
					<div className={style.box}>
						<div className={style.innerBox}>
							<div className={style.logoWrapper}>
								{logoLinks.map((link, index) => {
									return (
										<div className={style.pressLinkWrapper} key={index}>
											{link}
										</div>
									);
								})}
							</div>
						</div>
					</div>
				) : (
					<Slider {...settings}>
						{logoLinks.map((link, index) => (
								<React.Fragment key={index}>{link}</React.Fragment>
						))}
					</Slider>
				)}
			</div>
	);
};
