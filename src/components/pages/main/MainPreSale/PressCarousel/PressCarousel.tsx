import React, {useRef} from 'react';
import { Autoplay, Navigation } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react/swiper-react";
import "swiper/swiper-bundle.min.css";
import "swiper/swiper.min.css";
import "swiper/modules/navigation/navigation.min.css";

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import style from 'components/pages/main/MainPreSale/PressCarousel/PressCarousel.module.scss';

// import bloombergSvg from 'static/images/MainPage/pre-sale-press/logo_bloomberg.svg';

// import apnewsSvg from 'static/images/MainPage/pre-sale-press/logo_apnews.svg';
// import coingapeSvg from 'static/images/MainPage/pre-sale-press/logo_coingape.svg';
// import yahooMoneySvg from 'static/images/MainPage/pre-sale-press/logo_yahoo_money.svg';
// import nasdaqSvg from 'static/images/MainPage/pre-sale-press/logo_nasdaq.svg';
// import benzingaSvg from 'static/images/MainPage/pre-sale-press/logo_benzinga.svg';
// import digitaljournalSvg from 'static/images/MainPage/pre-sale-press/logo_digitaljournal.svg';
// import entrepreneurSvg from 'static/images/MainPage/pre-sale-press/logo_entrepreneur.svg';
//
// import cryptocurrencySvg from 'static/images/MainPage/pre-sale-press/logo_cryptocurrency.svg';
// import yahooSportsSvg from 'static/images/MainPage/pre-sale-press/logo_yahoo_sports.svg';
// import theguardianSvg from 'static/images/MainPage/pre-sale-press/logo_theguardian.svg';
// import sydneynewstodaySvg from 'static/images/MainPage/pre-sale-press/logo_sydneynewstoday.svg';
// import football365Svg from 'static/images/MainPage/pre-sale-press/logo_football365.svg';
// import theTimesSvg from 'static/images/MainPage/pre-sale-press/logo_thetimes.svg';

import logoCoinmarketcap from 'static/images/MainPage/pre-sale-press/logo_coinmarketcap.svg';
import yahooSvg from 'static/images/MainPage/pre-sale-press/logo_yahoo_finance.svg';
import investingSvg from 'static/images/MainPage/pre-sale-press/logo_investing.svg';
import coinTelegraphSvg from 'static/images/MainPage/pre-sale-press/logo_cointelegraph.svg';
import marketsSvg from 'static/images/MainPage/pre-sale-press/logo_markets.svg';
import bitcoinSvg from 'static/images/MainPage/pre-sale-press/logo_bitcoin.png';
import beInCryptoSvg from 'static/images/MainPage/pre-sale-press/logo_beincrypto.svg';
import ambcryptoSvg from 'static/images/MainPage/pre-sale-press/logo_ambcrypto.svg';
import cryptoDailySvg from 'static/images/MainPage/pre-sale-press/logo_crypto_daily.svg';
import cryptonewsz from 'static/images/MainPage/pre-sale-press/cryptonewsz.png';
import coinquora from 'static/images/MainPage/pre-sale-press/coinquora.svg';
import bitcoinistSvg from 'static/images/MainPage/pre-sale-press/logo_bitcoinist.svg';
import uTodaySvg from 'static/images/MainPage/pre-sale-press/logo_utoday.svg';
import techbullion from 'static/images/MainPage/pre-sale-press/techbullion.svg';
import newsBtcSvg from 'static/images/MainPage/pre-sale-press/logo_newsBTC.svg';
import coinpedia from 'static/images/MainPage/pre-sale-press/coinpedia.svg';
import thenewscrypto from 'static/images/MainPage/pre-sale-press/thenewscrypto.svg';

const logoLinks = [
	{
		href: 'https://coinmarketcap.com/headlines/news/the-novatar-is-ready-to-revolutionize-the-way-we-think-about-digital-identities/',
		icon: logoCoinmarketcap,
	},
	{
		href: 'https://finance.yahoo.com/finance/news/novatar-disrupt-digital-identity-120000597.html',
		icon: yahooSvg,
	},
	{
		href: 'https://www.investing.com/news/cryptocurrency-news/the-novatar--an-ultimate-nft-project-with-limited-collection-of-25k-avatars-2726539',
		icon: investingSvg,
	},
	{
		href: 'https://cointelegraph.com/press-releases/the-novatar-the-nft-project-that-will-define-your-virtual-identity',
		icon: coinTelegraphSvg,
	},
	{
		href: 'https://markets.businessinsider.com/news/stocks/the-novatar---the-project-that-will-define-your-virtual-identity-1031066738',
		icon: marketsSvg,
	},
	{
		href: 'https://news.bitcoin.com/the-novatar-the-best-place-to-create-your-digital-identity/',
		icon: bitcoinSvg,
	},
	{
		href: 'https://beincrypto.com/the-novatar-ultimate-nft-project-with-limited-collection-of-25k-avatars/',
		icon: beInCryptoSvg,
	},
	{
		href: 'https://ambcrypto.com/novatar-a-new-nft-project-that-changes-the-perception-of-digital-identity/',
		icon: ambcryptoSvg,
	},
	{
		href: 'https://cryptodaily.co.uk/2021/12/the-novatar-is-ready-to-revolutionize-the-way-we-think-about-digital-identities',
		icon: cryptoDailySvg,
	},
	{
		href: 'https://www.cryptonewsz.com/the-novatar-an-nft-as-a-new-identity-and-virtual-life-gateway/',
		icon: cryptonewsz,
	},
	{
		href: 'https://bitcoinist.com/the-novatar-a-unique-collection-of-25000-nft-avatars/',
		icon: bitcoinistSvg,
	},
	{
		href: 'https://coinquora.com/the-novatar-an-ultimate-nft-project-with-limited-collection-of-25k-avatars/',
		icon: coinquora,
	},
	{
		href: 'https://u.today/press-releases/the-novatar-an-nft-as-digital-identity-for-the-booming-virtual-and-meta-worlds',
		icon: uTodaySvg,
	},
	{
		href: 'https://techbullion.com/the-novatar-the-first-ever-aging-nft-platform-with-25k-limited-avatar-collection/',
		icon: techbullion,
	},
	{
		href: 'https://coinpedia.org/press-release/novatar-identity-and-virtual-presence-metaverses/',
		icon: coinpedia,
	},
	{
		href: 'https://www.newsbtc.com/press-releases/the-novatar-an-nft-project-with-25k-limited-collection-of-avatars/',
		icon: newsBtcSvg,
	},
	{
		href: 'https://thenewscrypto.com/the-novatar-a-unique-collection-of-nft-avatars/',
		icon: thenewscrypto,
	},

	// {
	// 	href: 'https://www.thetimes.co.uk/article/premier-league-to-investigate-growing-links-between-clubs-and-cryptocurrency-firms-7pjm7hm5b',
	// 	icon: theTimesSvg,
	// },
	// {
	// 	href: 'https://www.theguardian.com/football/blog/2021/nov/18/here-be-cryptodragons-what-is-paul-pogba-selling-and-should-we-be-wary',
	// 	icon: theguardianSvg,
	// },
	// {
	// 	href: 'https://www.entrepreneur.com/article/397878',
	// 	icon: entrepreneurSvg,
	// },
	// {
	// 	href: 'https://www.bloomberg.com/press-releases/2021-11-07/cryptodragons-legendary-egg-sold-for-35-eth-in-seconds-during-primary-sale',
	// 	icon: bloombergSvg,
	// },
	// {
	// 	href: 'https://cointelegraph.com/news/nifty-news-2-5m-virtual-land-sale-metasoccer-raises-2-2m-cryptodragons-get-egg-cited',
	// 	icon: coinTelegraphSvg,
	// },
	// {
	// 	href: 'https://finance.yahoo.com/news/cryptodragons-legendary-dragon-egg-sold-160000886.html',
	// 	icon: yahooSvg,
	// },
	// {
	// 	href: 'https://apnews.com/article/technology-blockchain-2a78d6b0477574b8de4fbfd67d7f682e',
	// 	icon: apnewsSvg,
	// },
	// {
	// 	href: 'https://markets.businessinsider.com/news/stocks/cryptodragons-creates-history-35-eth-worth-nft-legendary-egg-sold-out-in-a-flash-1030945088',
	// 	icon: marketsSvg,
	// },
	// {
	// 	href: 'https://www.investing.com/news/cryptocurrency-news/nft-world-records-cryptodragons-sold-out-500-eggs-in-its-primary-presale-in-he-winkling-of-n-ye-2672008',
	// 	icon: investingSvg,
	// },
	// {
	// 	href: 'https://beincrypto.com/cryptodragons-eggs-come-first-what-will-be-next/',
	// 	icon: beInCryptoSvg,
	// },
	// {
	// 	href: 'https://ambcrypto.com/cryptodragons-a-unique-ethereum-blockchain-based-nft-metaverse/',
	// 	icon: ambcryptoSvg,
	// },
	// {
	// 	href: 'https://www.newsbtc.com/news/company/legendary-dragons-and-499-more-nft-eggs-sold-out-in-no-time/',
	// 	icon: newsBtcSvg,
	// },
	// {
	// 	href: 'https://news.bitcoin.com/cryptodragons-introduces-a-world-class-blockchain-dna-project/',
	// 	icon: bitcoinSvg,
	// },
	// {
	// 	href: 'https://cryptodaily.co.uk/2021/11/cryptodragons-successfully-sold-out',
	// 	icon: cryptoDailySvg,
	// },
	// {
	// 	href: 'https://bitcoinist.com/legendary-dragon-nft-egg-sold-out-in-10-seconds-during-primary-sale/',
	// 	icon: bitcoinistSvg,
	// },
	// {
	// 	href: 'https://coingape.com/cryptodragons-users-can-earn-by-holding-an-nft-dragon/',
	// 	icon: coingapeSvg,
	// },
	// {
	// 	href: 'https://u.today/cryptodragons-nft-ecosystem-introduces-its-ai-generated-collections-details-2',
	// 	icon: uTodaySvg,
	// },
	// {
	// 	href: 'https://money.yahoo.com/news/cryptodragons-legendary-egg-sold-35-214500406.html',
	// 	icon: yahooMoneySvg,
	// },
	// {
	// 	href: 'https://www.nasdaq.com/press-release/cryptodragons-legendary-egg-sold-for-35-eth-in-seconds-during-primary-sale-2021-11-07',
	// 	icon: nasdaqSvg,
	// },
	// {
	// 	href: 'https://www.benzinga.com/pressreleases/21/11/23944009/cryptodragons-legendary-egg-sold-for-35-eth-in-seconds-during-primary-sale',
	// 	icon: benzingaSvg,
	// },
	// {
	// 	href: 'https://www.digitaljournal.com/pr/cryptodragons-legendary-egg-sold-for-35-eth-in-seconds-during-primary-sale',
	// 	icon: digitaljournalSvg,
	// },
	// {
	// 	href: 'https://cryptocurrency.com.tr/here-be-cryptodragons-what-is-paul-pogba-selling-and-should-we-be-wary-22988',
	// 	icon: cryptocurrencySvg,
	// },
	// {
	// 	href: 'https://uk.sports.yahoo.com/news/cryptodragons-paul-pogba-selling-wary-200014771.html',
	// 	icon: yahooSportsSvg,
	// },
	// {
	// 	href: 'https://sydneynewstoday.com/cryptodragonsden-what-does-paul-pogba-sell-soccer/430191/',
	// 	icon: sydneynewstodaySvg,
	// },
	// {
	// 	href: 'https://www.football365.com/news/opinion-premier-league-clubs-should-tread-carefully-with-crypto-currency-paul-pogba',
	// 	icon: football365Svg,
	// }
];

export const PressCarousel: React.FC = () => {
	const navigationPrevRef = useRef(null);
	const navigationNextRef = useRef(null);

	return (
		<div className={style.pressCarousel}>
			<Swiper
				loop
				centeredSlides
				navigation={{
					prevEl: navigationPrevRef.current,
					nextEl: navigationNextRef.current,
				}}
				onBeforeInit={(swiper) => {
					// @ts-ignore
					swiper.params.navigation.prevEl = navigationPrevRef.current;
					// @ts-ignore
					swiper.params.navigation.nextEl = navigationNextRef.current;
				}}
				slidesPerView="auto"
				autoplay={{
					delay: 2500,
					disableOnInteraction: false,
					pauseOnMouseEnter: true,
				}}
				className={style.pressCarousel__swiper}
				spaceBetween={24}
				modules={[Autoplay, Navigation]}
			>
				{
					logoLinks.map((link, index) => (
						<SwiperSlide key={index} className={style.swiperSlide}>
							<a className={style.swiperSlide__content} href={link.href} target={'_blank'}>
								<img
									className={style.swiperSlide__content__icon}
									alt=""
									src={link.icon}
								/>
							</a>
						</SwiperSlide>
					))
				}
				<ConstrainedBox
					wrapperClass={style.pressCarousel__swiper__controls}
					boxClass={style.pressCarousel__swiper__controlsBoxClass}
				>
					<div ref={navigationPrevRef} className={style.pressCarousel__swiper__controls__buttonPrev} />
					<div ref={navigationNextRef} className={style.pressCarousel__swiper__controls__buttonNext} />
				</ConstrainedBox>
			</Swiper>
		</div>
	);
};
