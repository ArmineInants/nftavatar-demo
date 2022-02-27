import React, { useState } from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/AvatarReservation/AvatarReservation.module.scss';

import block from './components/reservation.jpg';
import blockTablet from './components/reservation-tablet.jpg';
import blockMob from './components/reservation-mob.jpg';
import { ReactComponent as PlusIcon } from 'components/pages/main/MainPreSale/AvatarReservation/components/plusIcon.svg';
import { ReactComponent as MinusIcon } from 'components/pages/main/MainPreSale/AvatarReservation/components/minusIcon.svg';
//import Outline from 'static/images/MainPage/Elements.svg';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { controller } from 'controllers/RootController';
// import { langService } from 'services/LangService';
import { Button } from 'components/common/buttons/Button/Button';
import { ReactComponent as Box } from './components/mini-box.svg';
import { observer } from 'mobx-react-lite';
import { Timer } from '../MainScreen/Timer/Timer';
import { STAGING_CONFIG } from 'constants/constants';

import outlineIconDesk from './components/outline-desktop.svg';
import outlineLiveIconDesk from './components/outline-live-dektop.svg';
import outlineLiveIconTab from './components/outline-live-tablet.svg';
import outlineLiveIconMob from './components/outline-live-mobile.svg';
import outlineFinishedIconDesk from './components/outline-finished-desktop.svg';
import outlineFinishedIconTab from './components/outline-finished-tablet.svg';
import outlineFinishedIconMob from './components/outline-finished-mobile.svg';
import outlineIconTab from './components/outline-tablet.svg';
import outlineIconMob from './components/outline-mobile.svg';
import presaleAvatar from './components/presale-avatar.png';
import rightSoldIcon from './components/leftWoman.png';
import leftSoldIcon from './components/rightWoman.png';
import centerSoldIcon from './components/muskWoman.png';
import { numberWithSpaces } from 'utils/numbers';
import classNames from 'classnames';
import { viewportScrollTo } from '../../../../../utils/viewport';
import { ESaleStageState } from '../../../../../controllers/presale/ReserveController';
import { Loader } from 'components/common/Loader/Loader';
import { ReactComponent as BoxMinus } from './components/Button-minus-disabled.svg';
import { ReactComponent as BoxPlus } from './components/Button-plus-disabled.svg';
import SoldImage from './components/sold-out.png';
import SoldImageMob from './components/sold-out-mobile.png';
import SoldImageTab from './components/sold-out-tablet.png';

const EmptySlot: React.FC<{ isPending: boolean }> = ({ isPending }) => {
	return <div className={style.emptyWrapper}>{isPending && <Loader />}</div>;
};

export const AvatarReservation: React.FC = observer(() => {
	const [reservedAvatarsCount, setReservedAvatarsCount] = useState(1);
	const { isPresaleDateNotExpired, presaleDate } = controller.home;

	const { presale, reserve, finalStageSteps, reservationPending } =
		controller.home.reserveController;
	const { userState } = controller.currentUser;
	const isPending = reservationPending.pending;
	const status = finalStageSteps[0].state;
	// const [isBuying, setIsBuying] = useState(false);
	const { isInWishlist } = controller.currentUser;
	const isRegistered = controller.currentUser.isRegistered();
	let time = '2:00';
	if (isInWishlist && isRegistered) {
		time = '1:45';
	}
	const stageLeft =
		isPresaleDateNotExpired || presale.left === undefined
			? numberWithSpaces(STAGING_CONFIG['1'].left)
			: numberWithSpaces(presale.left);

	const maxCount = 5;
	const avatarsLeft = maxCount - Number(userState.reserved);

	const increaseAmount = () => {
		if (avatarsLeft && reservedAvatarsCount + 1 > avatarsLeft) {
			return;
		}
		if (isRegistered) {
			reservedAvatarsCount < 5 && setReservedAvatarsCount(reservedAvatarsCount + 1);

			// if (reservedAvatarsCount === 4) {
			// 	controller.toast.makeToast(
			// 		`You cannot have more than ${5} avatars per wallet`,
			// 		'error'
			// 	);
			// }
		} else {
			reservedAvatarsCount < 5 && setReservedAvatarsCount(reservedAvatarsCount + 1);
		}
	};

	const decreaseAmount = () => {
		reservedAvatarsCount > 1 && setReservedAvatarsCount(reservedAvatarsCount - 1);
	};

	const onAvatarReserve = async () => {
		if (isPresaleDateNotExpired) {
			controller.toast.makeToast(`Pre-sale start: Feb 27, ${time} PM EST`, 'date');
		} else {
			await reserve(reservedAvatarsCount);
		}
	};
	return (
		<section
			className={classNames(style.section, {
				[style.finished]: status === ESaleStageState.SoldOut,
			})}
			id={'avatar-reservation'}
		>
			{status === ESaleStageState.SoldOut && (
				<>
					<div className={style.sold_out_top}>
						<div className={style.sold_image_top}>
							<div className={style.sold_out_text}>
								{new Array(50).fill(0).map(() => {
									return <div>SOLD-OUT</div>;
								})}
							</div>
						</div>
						<div className={style.sold_out_lent}>
							<div className={style.sold_out_text}>
								{new Array(50).fill(0).map(() => {
									return <div>SOLD-OUT</div>;
								})}
							</div>
						</div>
					</div>

					<div className={style.sold_image_container}>
						<picture>
							<source srcSet={SoldImageMob} media="(max-width: 767px)" />
							<source srcSet={SoldImageTab} media="(max-width: 1279px)" />
							<img src={SoldImage} alt="outline" loading={'lazy'} />
						</picture>
						<div className={style.main_screen_yellow_line_dad}>
							<span className={style.yellow_black_line_text}>
								Next Phase is coming...
							</span>
							<Button
								dontSetInlineSize
								disabled={false}
								isLoading={false}
								onClick={() => viewportScrollTo('wishlist-block')}
								// brackets
							>
								go to wishlist
							</Button>
						</div>
					</div>
				</>
			)}

			<ConstrainedBox boxClass={classNames(style.box)}>
				{status === ESaleStageState.Pending && (
					<div className={style.wrapper}>
						<div className={style.titleBlock}>
							<h1 className={cx(style.title, 'headline-semi-large-font')}>
								Novatar <span className={'accentText'}>PRE-SALE</span>
							</h1>
							<div className={style.outline__wrapper}>
								<picture>
									<source srcSet={outlineIconMob} media="(max-width: 767px)" />
									<source srcSet={outlineIconTab} media="(max-width: 1279px)" />
									<img
										src={outlineIconDesk}
										alt="outline"
										className={style.outline__image}
										loading={'lazy'}
									/>
								</picture>
							</div>

							<p className={cx('body-font-20', style.description)}>
								Get your Novatar during the Pre-Sale stage and secure your spot for
								further minting with your preferred gas fee
							</p>
							{/*
						<div className={style.stageText}>
							<div />
							<span
								className={cx(style.title__stage, style.lightblue, 'body-font-20')}
							>
								THE FINAL PHASE WILL BE A DUTCH AUCTION
						*/}
							<div className={style.furtherSales}>
								<div className={style.furtherSales__square} />
								<span className={cx(style.furtherSales__text, 'accentText')}>
									THE FINAL SALES WILL BE A DUTCH AUCTION
								</span>
								<div className={style.furtherSales__square} />
							</div>

							<div className={style.center}>
								<div className={style.leftBlock}>
									<div className={cx('body-font-20', style.description)}>
										{stageLeft}
									</div>
									<div className={cx(style.novatarsLeftWrap)}>
										Novatars
										<br />
										out of 25 000
									</div>
								</div>

								<div className={style.rightBlock}>
									<div className={style.deadline}>
										<p>
											<span className={'accentText'}>February 27</span>
											{` ${time} PM
										EST`}
										</p>
									</div>
									<div className={style.timer}>
										<Timer
											title={''}
											deadlineDate={presaleDate}
											theme={'default'}
											isReminderVisible={false}
											showStage={false}
											noBackground={true}
											compact={true}
										/>
									</div>
								</div>
							</div>
						</div>
						<div className={style.content}>
							<picture>
								<source srcSet={blockMob} media="(max-width: 767px)" />
								<source srcSet={blockTablet} media="(max-width: 1279px)" />
								<img
									src={block}
									alt="man Novatar"
									className={style.avatarBox}
									loading={'lazy'}
								/>
							</picture>
							<div className={style.rightBlock}>
								<h1 className={cx(style.title, 'headline-large-font')}></h1>
								<div className={style.description}>0.1 ETH</div>
								<div className={style.stageText}>
									<div />
									<span className={style.lightblue}>PRE-SALE</span>
									<div />
								</div>
								<div className={style.counter}>
									<button
										onClick={decreaseAmount}
										className={style.controlButton}
										disabled={reservedAvatarsCount <= 1}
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
										disabled={reservedAvatarsCount === avatarsLeft}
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
								<p className={cx(style.warning)}>Maximum 5 Novatars</p>
								<Button
									classNames={[style.reserveButton]}
									onClick={onAvatarReserve}
									// width={264}
									// height={64}
									id={'reserve_avatar'}
									// brackets
									// disabled
									// heightToWidth={'high'}
									buttonType={'battery'}
									animated
								>
									Total {(0.1 * reservedAvatarsCount).toFixed(1)} ETH
								</Button>
								<p className={cx('body-font-18', style.novatarsLeft)}>
									<span className={'accentText'}>{stageLeft} </span>Novatars are
									available for Pre-sale
								</p>
							</div>
						</div>
					</div>
				)}
				{status === ESaleStageState.Live && (
					<div className={classNames(style.wrapper, style.started)}>
						<div className={style.titleBlock}>
							<div className={style.circle_container}>
								<div className={style.outline__wrapper}>
									<picture>
										<source
											srcSet={outlineLiveIconMob}
											media="(max-width: 767px)"
										/>
										<source
											srcSet={outlineLiveIconTab}
											media="(max-width: 12Vector.svg79px)"
										/>
										<img
											src={outlineLiveIconDesk}
											alt="outline"
											className={style.outline__image}
											loading={'lazy'}
										/>
									</picture>
								</div>
							</div>
							<h1 className={cx(style.title, 'headline-semi-large-font')}>
								Novatar pre-sale is <span className={'accentText'}>live</span>
							</h1>

							<p className={cx('body-font-20', style.description)}>
								Join the Novatar Pre-Sale and get your unique virtual identity.
								Buying your Novatar NOW gives the opportunity to secure your spot
								for further minting with the preferred gas fee.
							</p>
							{/*
						<div className={style.stageText}>
							<div />
							<span
								className={cx(style.title__stage, style.lightblue, 'body-font-20')}
							>
								THE FINAL PHASE WILL BE A DUTCH AUCTION
						*/}
							<div className={style.furtherSales}>
								<div className={style.furtherSales__square} />
								<span className={cx(style.furtherSales__text, 'accentText')}>
									THE FINAL SALES WILL BE A DUTCH AUCTION
								</span>
								<div className={style.furtherSales__square} />
							</div>
							<div className={style.presale_card_section}>
								<div className={style.center}>
									<div className={style.leftBlock}>
										<div className={cx('body-font-20', style.description)}>
											{stageLeft}
										</div>
										<div className={cx(style.novatarsLeftWrap)}>
											Novatars
											<br />
											out of 25 000
										</div>
									</div>
									<div className={style.presale_card_container}>
										<div
											className={style.presale_card_image}
											style={{ backgroundImage: `url(${presaleAvatar})` }}
										></div>
										<div className={style.presale_card}>
											<div className={style.yellow_blur} />
										</div>
										<div className={style.presale_card_container__text}>
											pre-sale is <br />
											<span>live</span>
										</div>
										{/*<img src={presaleAvatar}/>*/}
									</div>
								</div>
							</div>
						</div>
						<div className={style.content}>
							<picture>
								<source srcSet={blockMob} media="(max-width: 767px)" />
								<source srcSet={blockTablet} media="(max-width: 1279px)" />
								<img
									src={block}
									alt="man Novatar"
									className={style.avatarBox}
									loading={'lazy'}
								/>
							</picture>
							{avatarsLeft ? (
								<div className={style.rightBlock}>
									<h1 className={cx(style.title, 'headline-large-font')}></h1>
									<div className={style.description}>0.1 ETH</div>
									<div className={style.stageText}>
										<div />
										<span className={style.lightblue}>PRE-SALE</span>
										<div />
									</div>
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
									<p className={cx(style.warning)}>Maximum 5 Novatars</p>
									<Button
										classNames={[style.reserveButton]}
										onClick={onAvatarReserve}
										// width={264}
										// height={64}
										id={'reserve_avatar'}
										// brackets
										disabled={isPending}
										// heightToWidth={'high'}
										buttonType={'battery'}
										animated
									>
										Total {(0.1 * reservedAvatarsCount).toFixed(1)} ETH
									</Button>
									<p className={cx('body-font-18', style.novatarsLeft)}>
										<span className={'accentText'}>{stageLeft} </span>Novatars
										are available for Pre-sale
									</p>
									{!!isPending && <EmptySlot isPending={true} />}
								</div>
							) : (
								<div className={cx(style.rightBlock, style.notAvailable)}>
									<div className={style.description}>0.1 ETH</div>
									<div className={style.stageText}>
										<div />
										<span className={style.lightblue}>PRE-SALE</span>
										<div />
									</div>
									<div className={style.counter}>
										<BoxMinus className={style.buttonBox} />
										<div className={style.number}>5</div>
										<BoxPlus className={style.buttonBox} />
									</div>
									<p className={cx(style.youGot)}>
										<span className={'accentText'}>you got </span>
										<br />5 Novatars
									</p>
									<p className={style.bottomText}>
										You have reached the max limit of Novatars per wallet
									</p>
								</div>
							)}
						</div>
					</div>
				)}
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
											loading={'lazy'}
										/>
									</picture>
								</div>
							</div>
							<h1 className={cx(style.title, 'headline-semi-large-font')}>
								PRE-SALE is <span className={'accentText'}>sold out</span>
							</h1>

							<p className={cx('body-font-20', style.description)}>
								CONGRATS! All the 10 000 Novatars available on the First Pre-Sale
								have been SOLD OUT. Join the second Pre-Sale to secure your spot for
								further minting with the preferred gas fee.
							</p>
							{/*
						<div className={style.stageText}>
							<div />
							<span
								className={cx(style.title__stage, style.lightblue, 'body-font-20')}
							>
								THE FINAL PHASE WILL BE A DUTCH AUCTION
						*/}
							<div className={style.furtherSales}>
								<span>Second PRE-SALE </span>
								will be live soon
							</div>
						</div>
						<div className={style.content}>
							<picture>
								<source srcSet={blockMob} media="(max-width: 767px)" />
								<source srcSet={blockTablet} media="(max-width: 1279px)" />
								<img
									src={block}
									alt="man Novatar"
									className={style.avatarBox}
									loading={'lazy'}
								/>
							</picture>
							<div className={style.rightBlock}>
								<h1 className={cx(style.title, 'headline-large-font')}></h1>
								<div className={style.description}>0.1 ETH</div>
								<div className={style.stageText}>
									<div />
									<span className={style.lightblue}>Pre-Sale is sold out</span>
									<div />
								</div>
								<div className={style.avatars_container}>
									<div className={style.sold_avatar}>
										<img src={leftSoldIcon} />
										<div className={style.blue_blur} />
									</div>
									<div className={style.sold_avatar}>
										<img src={centerSoldIcon} />
										<div className={style.blue_blur} />
									</div>
									<div className={style.sold_avatar}>
										<img src={rightSoldIcon} />
										<div className={style.blue_blur} />
									</div>
								</div>
								<div className={style.sold_count}>
									<span>10000</span>
									Novatars sold out
								</div>
							</div>
						</div>
					</div>
				)}
			</ConstrainedBox>
		</section>
	);
});
