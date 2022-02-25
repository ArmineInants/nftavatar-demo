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
import { ReactComponent as BoxMinus } from './components/Button-minus-disabled.svg';
import { ReactComponent as BoxPlus } from './components/Button-plus-disabled.svg';
import { observer } from 'mobx-react-lite';
import { Timer } from '../MainScreen/Timer/Timer';
import { STAGING_CONFIG } from 'constants/constants';

import outlineIconDesk from './components/outline-desktop.svg';
import outlineIconTab from './components/outline-tablet.svg';
import outlineIconMob from './components/outline-mobile.svg';
import { numberWithSpaces } from 'utils/numbers';

export const AvatarReservation: React.FC = observer(() => {
	const [reservedAvatarsCount, setReservedAvatarsCount] = useState(1);
	const { isPresaleDateNotExpired, presaleDate } = controller.home;
	const { presale, reserve, finalStageSteps } = controller.home.reserveController;
	const { userState } = controller.currentUser;
	console.log(finalStageSteps[0].state);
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
			reservedAvatarsCount < avatarsLeft && setReservedAvatarsCount(reservedAvatarsCount + 1);

			// if (reservedAvatarsCount === 4) {
			// 	controller.toast.makeToast(
			// 		`You cannot have more than ${5} avatars per wallet`,
			// 		'error'
			// 	);
			// }
		} else {
			reservedAvatarsCount < avatarsLeft && setReservedAvatarsCount(reservedAvatarsCount + 1);
		}
	};

	const decreaseAmount = () => {
		reservedAvatarsCount > 1 && setReservedAvatarsCount(reservedAvatarsCount - 1);
	};

	const onAvatarReserve = async () => {
		if (isPresaleDateNotExpired) {
			controller.toast.makeToast(`Pre-sale start: Feb 27, ${time} PM EST`, 'date');
		}
		await reserve(reservedAvatarsCount);
	};
	return (
		<section className={style.section} id={'avatar-reservation'}>
			<ConstrainedBox boxClass={style.box}>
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
						{avatarsLeft ? (
							<div className={style.rightBlock}>
								<h1 className={cx(style.title, 'headline-large-font')}> </h1>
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
									<div className={style.number}>0</div>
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
			</ConstrainedBox>
		</section>
	);
});
