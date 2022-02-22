import React from 'react';
import cx from 'classnames';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import style from 'components/pages/main/MainPreSale/MainScreen/MainScreen.module.scss';
// import avatars from 'static/images/MainPage/evolution2.png';
import { Button } from 'components/common/buttons/Button/Button';
import { observer } from 'mobx-react-lite';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { ReactComponent as ArrowIcon } from 'static/icons/ArrowRight.svg';
// import { map, range } from 'lodash';
import { mainScreenVideoPath, mainScreenVideoPoster } from 'constants/static';
// import { controller } from 'controllers/RootController';
// import { Timer } from './Timer/Timer';
import { viewportScrollTo } from 'utils/viewport';
import { controller } from 'controllers/RootController';
// import { PRESALE_DATE } from 'constants/constants';
// import { Socials, socialTypes } from 'components/common/Socials/Socials';

const assets = {
	video: mainScreenVideoPath,
	poster: mainScreenVideoPoster,
};

export const MainScreen: React.FC = observer(() => {
	const { isInWishlist, isRegistered } = controller.currentUser;
	let time = '2:00';
	if (isInWishlist && isRegistered()) {
		time = '1:45';
	}
	// const [currentImage, setCurrentImage] = useState(1);
	// const { openVideoModal } = controller.home.video;
	// const onTimerClickHandler = () => {
	// 	viewportScrollTo('presale-stages');
	// };

	// const { isPresaleDateNotExpired } = controller.home;

	// const slide = (side: 'left' | 'right') => {
	// 	if (side === 'left' && currentImage !== 1) {
	// 		setCurrentImage(currentImage - 1);
	// 	} else if (side === 'right' && currentImage !== Object.keys(imagesList).length) {
	// 		setCurrentImage(currentImage + 1);
	// 	}
	// };

	return (
		<section className={style.mainScreen}>
			<div className={style.sectionInner}>
				<ConstrainedBox boxClass={style.box}>
					<div className={style.center}>
						<h1 className={cx(style.title)}>
							<span className={style.inline}>
								<span className={cx(style.accentText, 'blueText')}>Demo </span>
								avatars
							</span>
							<span className={cx(style.subtitle)}>
								{' '}
								that{' '}
								<span className={cx(style.accentText, 'blueText', style.appear)}>
									grow up
								</span>
							</span>
						</h1>
						<p className={style.description}>
							A limited collection of 25K NFT avatars that can age from a baby into an
							adult
						</p>
						<div className={style.buttonWrapper}>
							<Button
								buttonType="battery"
								size="small"
								disabled={false}
								onClick={() => viewportScrollTo('avatar-reservation')}
								isLoading={false}
								width={265}
								height={80}
								animated
								// brackets
							>
								JOIN PRE-SALE <ArrowIcon className={style.buttonWrapper__icon} />
							</Button>
							<div className={cx(style.priceBlock, style.dateBlock, 'hidden-mobile')}>
								<div className={cx(style.accentText, 'accentText')}>
									February 27
								</div>
								<div className={style.secondary}>{`${time} PM EST`}</div>
							</div>
							<div className={cx(style.priceBlock, 'hidden-mobile')}>
								<div className={cx(style.price, 'accentText')}>0.1 ETH</div>
								<div className={style.secondary}>for a novatar</div>
							</div>
							{/* <Socials
								listClass={style.socialLinks}
								theme="bordered"
								iconsList={[socialTypes.twitter, socialTypes.discord]}
							/> */}
						</div>

						<div className={cx(style.inlineBlock)}>
							<div className={cx(style.priceBlock)}>
								<div className={cx(style.accentText, 'accentText')}>
									February 27
								</div>
								<div className={style.secondary}>{`${time} PM EST`}</div>
							</div>
							<div className={cx(style.priceBlock)}>
								<div className={'accentText'}>0.1 ETH</div>
								<div className={style.secondary}>for a Novatar</div>
							</div>
						</div>
						<div className={style.furtherSales}>
							<div className={style.furtherSales__square} />
							<span className={style.furtherSales__text}>
								THE FINAL SALES WILL BE{' \n'}
								<span className="accentText">A Dutch Auction</span>
							</span>
							<div className={style.furtherSales__square} />
						</div>
					</div>
					<div>
						<div className={style.avatarsContainer}>
							<video
								id="promoVideo"
								autoPlay
								muted={true}
								loop
								controls={false}
								preload="metadata"
								poster={assets.poster}
								playsInline
								// style={{ display: currentImage === 1 ? 'block' : 'none' }}
								// disablePictureInPicture
							>
								<source src={assets.video} type="video/mp4" />
							</video>
							{/* <img
								src={(imagesList as any)[currentImage] as string}
								className={style.avatarWrapper}
								alt="baby and woman Novatars"
								style={{ display: currentImage === 2 ? 'block' : 'none' }}
								loading={'lazy'}
							/> */}
						</div>
						{/* <div className={style.navigationWrapper}>
							<div
								className={cx(
									style.navigationButton,
									style.navLeft,
									currentImage > 1 && style.navActive
								)}
								onClick={() => slide('left')}
							>
								<ArrowIcon />
							</div>
							<div className={style.progressBarVisible}>
								<div className={style.progressBar}>
									{map(range(Object.keys(imagesList).length), (i) => {
										return (
											<div
												key={i}
												className={cx(
													style.progressPoint,
													currentImage === i + 1 &&
														style.activeProgressPoint
												)}
											/>
										);
									})}
								</div>
							</div>
							<div
								className={cx(
									style.navigationButton,
									style.navRight,
									currentImage < Object.keys(imagesList).length && style.navActive
								)}
								onClick={() => slide('right')}
							>
								<ArrowIcon />
							</div>
						</div> */}
					</div>
				</ConstrainedBox>
				{/* {!!isPresaleDateNotExpired && (
					<div className={style.timer}>
						<Timer
							title={
								<>
									Pre-sale starts on<span>February 27, 2:00 PM EST</span>
								</>
							}
							deadlineDate={PRESALE_DATE}
							theme={'default'}
							onClick={onTimerClickHandler}
							isReminderVisible={false}
						/>
						<div className={style.wishlistBtn}>
							<Button
								// buttonType="void"
								size="small"
								disabled={false}
								onClick={() => viewportScrollTo('wishlist-block')}
								isLoading={false}
								width={216}
								height={48}
							>
								go to wishlist
							</Button>
						</div>
					</div>
				)} */}
			</div>
		</section>
	);
});
