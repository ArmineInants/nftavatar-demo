import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/DragonCoin/DragonCoin.module.scss';

import ethIcon from './components/ethIcon.svg';
// import coinSvg from './components/coin.svg';
import { ReactComponent as EtherscanLogo } from 'components/pages/main/MainPreSale/VerifiedAddress/components/images/EtherscanLogo.svg';
import { ReactComponent as HackenLogo } from 'static/images/MainPage/preSaleMainScreen/HackenLogo.svg';
import { ReactComponent as HackenName } from 'static/images/MainPage/preSaleMainScreen/HackenName.svg';
import randomEgg from './components/random.png';
import epicEgg from './components/epic.png';
import legendaryEgg from './components/legendary.png';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import UnderlineImg from '../DragonsUniverse/components/underline.svg';
import { GradientText } from 'components/common/GradientText/GradientText';
import { isMobileWidth } from 'utils/responsive';

const HACKEN_URL = 'https://hacken.io/audits/#crypto_dragons';
const CONTRACT_LINK = 'https://etherscan.io/address/0xeC512CFF798D59AaeF786f0bD4309811a097a728';

export const DragonCoin: React.FC = () => {
	return (
		<section className={style.section}>
			<div className={style.eclipse} />
			<div className={style.eclipse2} />
			<ConstrainedBox boxClass={style.box}>
				<div className={style.wrapper}>
					<div className={style.leftBlock}>
						<h1 className={style.title}>
							<span>Dragon Coin</span>
							<span className={style.coinText}>
								{/* <img src={coinSvg} alt="" /> */}
								CDC
							</span>
						</h1>
						<p>
							Dragon Coin is the token of CryptoDragons project and will be used in
							our Metaverse.
						</p>
						<div className={style.row}>
							<div className={style.col}>
								<p>Total Token Supply</p>
								<div className={style.supply}>
									<GradientText>100,000,000</GradientText>
								</div>
							</div>
							<div className={style.col}>
								<p>Blockchain Network</p>
								<div className={style.network}>
									<img src={ethIcon} alt="" />
									<GradientText>ETH</GradientText>
								</div>
							</div>
						</div>
						<div className={style.contracts}>
							<div>
								<a
									href={CONTRACT_LINK}
									target={'_blank'}
									className={style.contract}
									rel="noreferrer"
								>
									<EtherscanLogo />
									<span>Smart contract</span>
								</a>
							</div>
							<div className={style.verifiedByHackenWrapper}>
								<a
									href={HACKEN_URL}
									target={'_blank'}
									rel="noreferrer"
									className={style.hackenLogo}
								>
									<HackenLogo className={style.hackenlogoSvg} />
									<div className={style.verifiedByHackenTextWrapper}>
										<div className={style.wellSecured}>Well Secured</div>{' '}
										<div>Smart Contract Audit</div>{' '}
										<div>
											<span>by </span> <HackenName />
										</div>
									</div>
								</a>
							</div>
						</div>
					</div>
					<div className={style.rightBlock}>
						<div className={style.titleBlock}>
							<span className={style.smalltitle}>
								All the Dragon Riders who{' '}
								{isMobileWidth() ? (
									<>
										<span className={style.subtitle}>
											bought and <img src={UnderlineImg} alt="" />
										</span>
										<br />
										<span className={style.subtitle}>
											will buy Eggs <img src={UnderlineImg} alt="" />
										</span>
									</>
								) : (
									<>
										<br />
										<span className={style.subtitle}>
											bought and will buy Eggs{' '}
											<img src={UnderlineImg} alt="" />
										</span>
									</>
								)}
								before the mint, will get Dragon Coins as an airdrop
							</span>
						</div>
						<p>
							The Egg owners will get airdrops for each Egg with the following
							distribution:
						</p>
						<div className={style.eggsRow}>
							<div className={style.eggsCol}>
								<img src={randomEgg} alt="" />
								<div className={cx(style.label, style.random)}>Random</div>
								<div className={style.number}>1,200 СDC</div>
							</div>
							<div className={style.eggsCol}>
								<img src={epicEgg} alt="" />
								<div className={cx(style.label, style.epic)}>Epic</div>
								<div className={style.number}>10,000 СDC</div>
							</div>
							<div className={style.eggsCol}>
								<img src={legendaryEgg} alt="" />
								<div className={cx(style.label, style.legendary)}>Legendary</div>
								<div className={style.number}>50,000 СDC</div>
							</div>
						</div>
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
};
