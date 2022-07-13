import React, { useState } from 'react';
import classNames from 'classnames';
import { format } from 'date-fns';
import { observer } from 'mobx-react-lite';

import style from 'components/pages/main/MainPreSale/AvatarReservation/AvatarReservation.module.scss';

import { ReactComponent as PlusIcon } from 'components/pages/main/MainPreSale/AvatarReservation/components/plusIcon.svg';
import { ReactComponent as MinusIcon } from 'components/pages/main/MainPreSale/AvatarReservation/components/minusIcon.svg';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { controller } from 'controllers/RootController';
import { Button } from 'components/common/buttons/Button/Button';
import Image from 'components/common/Image';
// import { numberWithSpaces } from 'utils/numbers';
// import { Timer } from '../MainScreen/Timer/Timer';

// import outlineIconDesk from './components/outline-desktop.svg';
// import outlineLiveIconDesk from './components/outline-live-dektop.svg';
// import outlineLiveIconTab from './components/outline-live-tablet.svg';
// import outlineLiveIconMob from './components/outline-live-mobile.svg';
import outlineFinishedIconDesk from './components/outline-finished-desktop.svg';
import outlineFinishedIconTab from './components/outline-finished-tablet.svg';
import outlineFinishedIconMob from './components/outline-finished-mobile.svg';
// import outlineIconTab from './components/outline-tablet.svg';
// import outlineIconMob from './components/outline-mobile.svg';
// import presaleAvatar from './components/presale-avatar.png';
import rightSoldIcon from './components/leftWoman.png';
import leftSoldIcon from './components/rightWoman.png';
import centerSoldIcon from './components/muskWoman.png';
import avatarsSoldIcon from './components/sold-avatars-mob.png';
import { ESaleStageState } from '../../../../../controllers/presale/ReserveController';
import { ReactComponent as BoxMinus } from './components/Button-minus-disabled.svg';
import { ReactComponent as BoxPlus } from './components/Button-plus-disabled.svg';
// import SoldImage from './components/sold-out.png';
// import SoldImageMob from './components/sold-out-mobile.png';
// import SoldImageTab from './components/sold-out-tablet.png';
import { ReactComponent as Box } from './components/mini-box.svg';

import reservationDesktop from './components/reservation_desktop.png';
import reservationDesktop2x from './components/reservation_desktop@2x.png';
import reservationDesktopWebp from './components/reservation_desktop.webp';
import reservationDesktopWebp2x from './components/reservation_desktop@2x.webp';
import reservationTablet from './components/reservation_tablet.png';
import reservationTablet2x from './components/reservation_tablet@2x.png';
import reservationTabletWebp from './components/reservation_tablet.webp';
import reservationTabletWebp2x from './components/reservation_tablet@2x.webp';
import reservationMobile from './components/reservation_mobile.png';
import reservationMobile2x from './components/reservation_mobile@2x.png';
import reservationMobileWebp from './components/reservation_mobile.webp';
import reservationMobileWebp2x from './components/reservation_mobile@2x.webp';
import reservationNarrowMobile from './components/reservation_narrow_mobile.png';
import reservationNarrowMobile2x from './components/reservation_narrow_mobile@2x.png';
import reservationNarrowMobileWebp from './components/reservation_narrow_mobile.webp';
import reservationNarrowMobileWebp2x from './components/reservation_narrow_mobile@2x.webp';
interface AvatarReservationProps {
	reserveBlockOnly?: boolean;
	forNovacity?: boolean
}

export const AvatarReservation: React.FC<AvatarReservationProps> = observer(({reserveBlockOnly = false, forNovacity = false}) => {
	const [reservedAvatarsCount, setReservedAvatarsCount] = useState(1);
	const { isPresaleDateNotExpired, presaleDate } = controller.home;

	const { reserve, currentSale, reservationPending } =
		controller.home.publicSaleController;
	const { userState } = controller.currentUser;
	const isPending = reservationPending.pending;
	const status = currentSale.state;
	const isRegistered = controller.currentUser.isRegistered();
	// const stageLeft = numberWithSpaces(currentSale.quantity);
	const date = format(presaleDate, 'MMMM d');
	const time = '12';
	const isSoon = currentSale.isSoon;

	const maxCount = 5;
	const avatarsLeft = maxCount - Number(userState.reserved);

	const increaseAmount = () => {
		if (avatarsLeft && reservedAvatarsCount + 1 > avatarsLeft) {
			return;
		}
		if (isRegistered) {
			reservedAvatarsCount < 5 && setReservedAvatarsCount(reservedAvatarsCount + 1);
		} else {
			reservedAvatarsCount < 5 && setReservedAvatarsCount(reservedAvatarsCount + 1);
		}
	};

	const decreaseAmount = () => {
		reservedAvatarsCount > 1 && setReservedAvatarsCount(reservedAvatarsCount - 1);
	};

	const onAvatarReserve = async () => {
		if (isPresaleDateNotExpired) {
			controller.toast.makeToast(isSoon
				? 'The sales will start soon, stay tuned!'
				: `Mint start: ${date}, ${time} PM EST`, 'date'
			);
		} else {
			await reserve(reservedAvatarsCount);
		}
	};

	// let props: any = {};
	// switch (status) {
	// 	case ESaleStageState.Live: {
	// 		props = {
	// 			title: `Phase ${activePhase} Sales are`,
	// 			status: 'live',
	// 			outline: outlineLiveIconDesk,
	// 			outlineTablet: outlineLiveIconTab,
	// 			outlineMobile: outlineLiveIconMob,
	// 		};
	// 		break;
	// 	}
	// 	case ESaleStageState.Pending: {
	// 		props = {
	// 			title: 	`Phase ${activePhase} is`,
	// 			status: 'coming',
	// 			outline: outlineIconDesk,
	// 			outlineTablet: outlineIconTab,
	// 			outlineMobile: outlineIconMob,
	// 		};
	// 		break;
	// 	}
	// 	default:
	// 		break;
	// }

	return (
		<>
			{/* {!reserveBlockOnly &&
				<section
					className={classNames(style.section, {
						[style.finished]: status === ESaleStageState.SoldOut,
					})}
				>
					{status === ESaleStageState.SoldOut && (
						<>
							<div className={style.sold_out_top}>
								<div className={style.sold_image_top}>
									<div className={style.sold_out_text}>
										{new Array(50).fill(0).map((_, index) => {
											return <div key={index} className={index === 0 ? style.firstSoldOut : ''}>SOLD OUT</div>;
										})}
									</div>
								</div>
								<div className={style.sold_out_lent}>
									<div className={style.sold_out_text}>
										{new Array(50).fill(0).map((_, index) => {
											return <div key={index}>SOLD OUT</div>;
										})}
									</div>
								</div>
							</div>

							<div className={style.sold_image_container}>
								<picture>
									<source srcSet={SoldImageMob} media="(max-width: 767px)" />
									<source srcSet={SoldImageTab} media="(max-width: 1279px)" />
									<img src={SoldImage} alt="outline" loading="lazy" />
								</picture>
								<div className={style.main_screen_yellow_line_dad}>
									<span className={style.yellow_black_line_text}>
										The Wishlist is sold out!
									</span>
								</div>
							</div>
						</>
					)}

					<ConstrainedBox boxClass={style.box}>
						<div
						className={classNames(style.titleBlock, {
								[style.titleBlock_live]: status === ESaleStageState.Live,
							})}
						>
							<h1 className={style.title}>
								{props.title}
								<div className={style.title__status}>
									{props.status}
									<picture className={style.title__status__outline}>
										<source srcSet={props.outlineMobile} media="(max-width: 767px)" />
										<source srcSet={props.outlineTablet} media="(max-width: 1279px)" />
										<img
											src={props.outline}
											alt="outline"
											className={classNames(style.title__status__outline__icon)}
											loading="lazy"
										/>
									</picture>
								</div>
							</h1>

							<p className={style.description}>
								Join the Novatar Sales and get your unique virtual identity.
								Buying your Novatar NOW gives the opportunity to secure your spot for further minting with the preferred gas fee.
							</p>
							<div className={style.furtherSales}>
								<div className={style.furtherSales__square} />
								<span className={style.furtherSales__text}>
									THE FINAL SALES WILL BE A DUTCH AUCTION
								</span>
								<div className={style.furtherSales__square} />
							</div>

							<div className={style.center}>
								<div className={style.leftBlock}>
									<div className={style.leftBlock__content}>
										<div className={style.leftBlock__content__value}>
											{stageLeft}
										</div>
										<div className={style.leftBlock__content__label}>
											{isSoon ? (
												<>
													Novatars will be
													<br />
													available soon...
												</>
											) : (
												<>
													Novatars
													<br />
													are available
												</>
											)}
										</div>
									</div>
								</div>

								<div className={style.rightBlock}>
									{
										status === ESaleStageState.Pending && (
											<>
												<div className={style.rightBlock__header}>
													<span className={'accentText'}>
														{date}
													</span>
													{` ${time} PM EST`}
												</div>
												<Timer
													title={''}
													deadlineDate={presaleDate}
													theme="default"
													isReminderVisible={false}
													showStage={false}
													noBackground
													compact
												/>
											</>
										)
									}
									{
										status === ESaleStageState.Live && (
											<>
												<div className={style.rightBlock__liveIllustration}>
													<div
														className={style.rightBlock__liveIllustration__image}
														style={{ backgroundImage: `url(${presaleAvatar})` }}
													/>
													<div className={style.rightBlock__liveIllustration__blockBlur}>
														<div className={style.rightBlock__liveIllustration__blockBlur__blur} />
													</div>
												</div>
												<div className={style.rightBlock__liveContent}>
													<div className={style.rightBlock__liveContent__text}>
														Phase {activePhase} is
														<div className={style.rightBlock__liveContent__text__live}>
															live
														</div>
													</div>
												</div>
											</>
										)
									}
								</div>
							</div>
						</div>
					</ConstrainedBox>
				</section>
			} */}
			<section id={'avatar-reservation'} className={classNames(style.reserveSection, forNovacity && style.reserveNovacitySection)}>
				<ConstrainedBox boxClass={style.box}>
					<div className={style.block}>
						<div className={style.block__illustration}>
							<Image
								mobile={forNovacity ? reservationNarrowMobile : reservationMobile}
								mobile2x={forNovacity ? reservationNarrowMobile2x :reservationMobile2x}
								mobileWebp={forNovacity ? reservationNarrowMobileWebp :reservationMobileWebp}
								mobileWebp2x={forNovacity ? reservationNarrowMobileWebp2x :reservationMobileWebp2x}

								tablet={reservationTablet}
								tablet2x={reservationTablet2x}
								tabletWebp={reservationTabletWebp}
								tabletWebp2x={reservationTabletWebp2x}

								desktop={reservationDesktop}
								desktop2x={reservationDesktop2x}
								desktopWebp={reservationDesktopWebp}
								desktopWebp2x={reservationDesktopWebp2x}

								alt="man Novatar"
								className={style.block__illustration__image}
							/>
						</div>
						<div className={style.block__content}>
							<div className={style.upperText}>
								Get your novatar
								<div className={style.infoBtn}>
									<span>?</span>
									<div className={classNames(style.infoTultip)}>
										Your baby-NFT will appear on your Wallet only after Minting (free for you, only gas will be required). This is a standard approach for sales in the NFT sphere and we guarantee that you will receive your Novatar after you mint it later on.
									</div>
								</div>
							</div>
							<div className={style.price}>
								{`${currentSale.price} ETH`}
							</div>
							{
								avatarsLeft ? (
									<>
										<div className={style.counter}>
											<button
												onClick={decreaseAmount}
												className={style.controlButton}
												disabled={reservedAvatarsCount <= 1 || isPending}
												title={
													reservedAvatarsCount <= 1
														? 'You cannot select less than 1 Avatar'
														: undefined
												}
											>
												<Box className={style.buttonBox} />
												<MinusIcon className={style.plusMinus} />
											</button>
											<div className={style.number}>{reservedAvatarsCount}</div>
											<button
												onClick={increaseAmount}
												className={style.controlButton}
												disabled={
													reservedAvatarsCount === avatarsLeft || isPending
												}
												title={
													reservedAvatarsCount === avatarsLeft
														? `You cannot select more than ${avatarsLeft} Avatars`
														: undefined
												}
											>
												<Box className={style.buttonBox} />
												<PlusIcon className={style.plusMinus} />
											</button>
										</div>
										<p className={style.warning}>
											Maximum 5 Novatars
										</p>
										<Button
											classNames={[style.reserveButton]}
											onClick={onAvatarReserve}
											id={'reserve_avatar'}
											disabled={isPending}
											buttonType={'battery'}
											animated={controller.home.appearingNovacity.playLottie6}
											isLoading={isPending}
										>
											Total {(currentSale.price * reservedAvatarsCount).toFixed(2)} ETH
										</Button>
										{/* <p className={style.novatarsLeft}>
											<span className={'accentText'}>{stageLeft} </span>
											{isSoon
												? 'Novatars will be available soon...'
												: 'Novatars are available'
											}
										</p> */}
									</>
								) : (
									<>
										<div className={style.counter}>
											<BoxMinus />
											<div className={style.number}>
												5
											</div>
											<BoxPlus />
										</div>
										<p className={style.warning}>Maximum 5 Novatars</p>
										<p className={style.youGot}>
											you got
											<br />
										<span className={'accentText'}>5 Novatars</span>
										</p>
										<p className={style.bottomText}>
											You have reached the max limit of Novatars per wallet
										</p>
									</>
								)
							}
						</div>
					</div>
					{status === ESaleStageState.SoldOut && (
						<div className={classNames(style.wrapper, style.finished)}>
							<div className={style.titleBlock}>
								<div className={style.circle_container}>
									<div className={style.outline__wrapper}>
										<picture>
											<source
												srcSet={outlineFinishedIconMob}
												media="(max-width: 767px)"
											/>
											<source
												srcSet={outlineFinishedIconTab}
												media="(max-width: 12Vector.svg79px)"
											/>
											<img
												src={outlineFinishedIconDesk}
												alt="outline"
												className={style.outline__image}
												loading="lazy"
											/>
										</picture>
									</div>
								</div>
								<h1 className={classNames(style.title, 'headline-semi-large-font')}>
									Wishlist is <span className={classNames('boldText', 'accentText')}>sold out</span>
								</h1>

								<p className={classNames('body-font-20', style.description)}>
									All the 1 500 Novatars available for the Wishlist phase have been SOLD OUT. <br className={'hidden-tablet'} />Join the further Sales phase to secure your spot for minting with the preferred gas fee. 
								</p>
								<div className={style.furtherSales}>
									<span>SALES </span>
									WILL BE SOON...
								</div>
							</div>
							<div className={style.content}>
								{/*<picture>*/}
								{/*	<source srcSet={blockMob} media="(max-width: 767px)" />*/}
								{/*	<source srcSet={blockTablet} media="(max-width: 1279px)" />*/}
								{/*	<img*/}
								{/*		src={block}*/}
								{/*		alt="man Novatar"*/}
								{/*		className={style.avatarBox}*/}
								{/*		loading="lazy"*/}
								{/*	/>*/}
								{/*</picture>*/}
								<div className={style.rightBlock}>
									<div className={style.description}>
										{`${currentSale.price} ETH`}
									</div>
									<div className={style.stageText}>
										<div />
										<span className={style.lightblue}>Wishlist is sold out</span>
										<div />
									</div>
									<div className={classNames(style.avatars_container, 'hidden-mobile')}>
										<div className={style.sold_avatar}>
											<img src={leftSoldIcon} loading="lazy" />
											<div className={style.blue_blur} />
										</div>
										<div className={style.sold_avatar}>
											<img src={centerSoldIcon} loading="lazy" />
											<div className={style.blue_blur} />
										</div>
										<div className={style.sold_avatar}>
											<img src={rightSoldIcon} loading="lazy" />
											<div className={style.blue_blur} />
										</div>
									</div>
									<div className={classNames(style.avatars_container, 'show-mobile')}>
										<img src={avatarsSoldIcon} loading="lazy" />
									</div>
									<div className={style.sold_count}>
										<span>1 500</span>
										Novatars sold out
									</div>
								</div>
							</div>
						</div>
					)}
				</ConstrainedBox>
			</section>
		</>
	);
});
