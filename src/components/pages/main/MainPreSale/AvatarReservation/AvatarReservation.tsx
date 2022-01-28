import React, { useState } from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/AvatarReservation/AvatarReservation.module.scss';

import block from './components/reservation.png';
import blockTablet from './components/reservation-tablet.png';
import blockMob from './components/reservation-mobile.png';
import PlusIcon from 'components/pages/main/MainPreSale/WhitelistWithCounter/components/images/plusIcon.svg';
import MinusIcon from 'components/pages/main/MainPreSale/WhitelistWithCounter/components/images/minusIcon.svg';
// import eclipse from 'static/images/MainPage/pre-sale-eclipse/eclipse-round.svg';

// import { ReactComponent as TwitterIoon } from 'static/icons/Socials/dark/twitter.svg';

// import { langService } from 'services/LangService';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { controller } from 'controllers/RootController';
import { isMobileWidth } from 'utils/responsive';
// import { langService } from 'services/LangService';
import { Button } from 'components/common/buttons/Button/Button';
import { ReactComponent as Box } from './components/mini-box.svg';
import { observer } from 'mobx-react-lite';

export const AvatarReservation: React.FC = observer(() => {
	const [reservedEggsCount, setReservedEggsCount] = useState(1);
	// const [isBuying, setIsBuying] = useState(false);
	const isRegistered = controller.currentUser.isRegistered();
	const eggsLeft = 5;
	const maxCount = 5;

	const buttonWidth = isMobileWidth() ? undefined : 264;
	const buttonHeight = isMobileWidth() ? undefined : 64;

	const increaseAmount = () => {
		if (eggsLeft && reservedEggsCount + 1 > eggsLeft) {
			return;
		}
		if (isRegistered) {
			// reservedEggsCount < userAvailableEggsCount &&
			// 	reservedEggsCount < maxCount &&
			// 	setReservedEggsCount(reservedEggsCount + 1);
			reservedEggsCount < 5 && setReservedEggsCount(reservedEggsCount + 1);

			if (reservedEggsCount === 4) {
				controller.toast.makeToast(
					`You cannot have more than ${5} avatars per wallet`,
					'error'
				);
			}
		} else {
			reservedEggsCount < 5 && setReservedEggsCount(reservedEggsCount + 1);
		}
	};

	const decreaseAmount = () => {
		reservedEggsCount > 1 && setReservedEggsCount(reservedEggsCount - 1);
	};

	const onEggReserve = async () => {
		controller.toast.makeToast(`Reservation is not available now`, 'info');
		// setIsBuying(true);
		// try {
		// 	await onActionClick(
		// 		rarity === 'random'
		// 			? EDragonType.Unknown
		// 			: rarity === 'epic'
		// 			? EDragonType.Epic20
		// 			: EDragonType.Legendary,
		// 		reservedEggsCount
		// 	);
		// } catch (e) {
		// 	setIsBuying(false);
		// }
		// setIsBuying(false);
	};
	return (
		<section className={style.section} id={'avatar-reservation'}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.wrapper}>
					{/* <img src={eclipse} alt={''} className={style.eclipse} /> */}
					<div className={style.titleBlock}>
						<h1 className={cx(style.title, 'headline-semi-large-font')}>
							Novatar <span className={style.pink}>Pre sale</span>
						</h1>
						<p className={cx('body-font-20', style.description)}>
							Get your Novatar during the Pre Sale stage and reserve your NFT for
							further minting. You will be able to mint your Novatar later on with
							your preferred gas charge.
						</p>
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
							<h1 className={cx(style.title, 'headline-large-font')}> </h1>
							<div className={style.description}>0.1 ETH</div>
							<div className={style.stageText}>
								<div />
								<span className={style.pink}>Pre sale</span>
								<div />
							</div>
							<div className={style.counter}>
								<button
									onClick={decreaseAmount}
									className={style.controlButton}
									disabled={reservedEggsCount <= 1}
									title={
										reservedEggsCount <= 1
											? 'You cannot select less than 1 Avatar'
											: undefined
									}
								>
									<Box className={style.buttonBox} />
									<img src={MinusIcon} alt={'-'} />
								</button>
								<div className={style.number}>{reservedEggsCount}</div>
								<button
									onClick={increaseAmount}
									className={style.controlButton}
									disabled={reservedEggsCount === maxCount}
									title={
										reservedEggsCount === maxCount
											? `You cannot select more than ${maxCount} Avatars`
											: undefined
									}
								>
									<Box className={style.buttonBox} />
									<img src={PlusIcon} alt={'+'} />
								</button>
							</div>
							<p className={cx('body-font-12', style.warning)}>
								Maximum 5 Novatars can be reserved per wallet
							</p>
							{isRegistered ? (
								<Button
									classNames={[style.reserveButton]}
									buttonType="transparent"
									onClick={onEggReserve}
									widht={buttonWidth}
									height={buttonHeight}
									id={'reserve_avatar'}
								>
									Reserve avatar
								</Button>
							) : (
								<Button
									classNames={[style.reserveButton]}
									onClick={controller.gameStartHandler}
									widht={buttonWidth}
									height={buttonHeight}
									brackets
									// isLoading={isBuying || isLocked}
									// id={'Reserve ' + rarity}
								>
									Connect wallet
								</Button>
							)}
							{/* {!isRegistered && (
								<Button
									classNames={[style.reserveButton]}
									onClick={controller.gameStartHandler}
									widht={buttonWidth}
									height={buttonHeight}
									brackets
									// isLoading={isBuying || isLocked}
									// id={'Reserve ' + rarity}
								>
									Connect wallet
								</Button>
							)} */}
						</div>
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
});
