import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/AvatarReservation/AvatarReservation.module.scss';

import block from './components/reservation.png';
import blockTablet from './components/reservation-tablet.png';
import blockMob from './components/reservation-mobile.png';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { controller } from 'controllers/RootController';
import { isMobileWidth } from 'utils/responsive';
import { Button } from 'components/common/buttons/Button/Button';
import { observer } from 'mobx-react-lite';

export const AvatarReservation: React.FC = observer(() => {
	// const [reservedNovatarsCount, setReservedNovatarsCount] = useState(1);
	// const [isBuying, setIsBuying] = useState(false);
	const isRegistered = controller.currentUser.isRegistered();
	// const novatarsLeft = 5;
	// const maxCount = 5;

	const buttonWidth = isMobileWidth() ? undefined : 264;
	const buttonHeight = isMobileWidth() ? undefined : 64;

	// const increaseAmount = () => {
	// 	if (novatarsLeft && reservedNovatarsCount + 1 > novatarsLeft) {
	// 		return;
	// 	}
	// 	if (isRegistered) {
	// 		// reservedNovatarsCount < userAvailableNovatarsCount &&
	// 		// 	reservedNovatarsCount < maxCount &&
	// 		// 	setReservedNovatarsCount(reservedNovatarsCount + 1);
	// 		reservedNovatarsCount < 5 &&
	// 			setReservedNovatarsCount(reservedNovatarsCount + 1);

	// 		if (reservedNovatarsCount === 4) {
	// 			controller.toast.makeToast(
	// 				`You cannot have more than ${5} avatars per wallet`,
	// 				'error'
	// 			);
	// 		}
	// 	} else {
	// 		reservedNovatarsCount < 5 && setReservedNovatarsCount(reservedNovatarsCount + 1);
	// 	}
	// };

	// const decreaseAmount = () => {
	// 	reservedNovatarsCount > 1 && setReservedNovatarsCount(reservedNovatarsCount - 1);
	// };

	// const onNovatarReserve = async () => {
	// 	controller.toast.makeToast(
	// 		`Reservation is not available now`,
	// 		'error'
	// 	);
	// setIsBuying(true);
	// try {
	// 	await onActionClick(
	// 		rarity === 'random'
	// 			? ENovatarType.Unknown
	// 			: rarity === 'epic'
	// 			? ENovatarType.Epic20
	// 			: ENovatarType.Legendary,
	// 		reservedNovatarsCount
	// 	);
	// } catch (e) {
	// 	setIsBuying(false);
	// }
	// setIsBuying(false);
	// };
	return (
		<section className={style.section} id={'avatar-reservation'}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.wrapper}>
					<div className={style.titleBlock}>
						<h1 className={cx(style.title, 'headline-semi-large-font')}>
							BUY your novatar
						</h1>
						<p className={cx('body-font-20', style.description)}>
							Buy your baby Novatar and transform it into an adult 30 days after
							minting your Novatar. Have the option to impact the aging process of
							your baby avatar on the blockchain. Either leave it as a baby or mature
							into an adult with unique traits and personality.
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
							<div className={style.description}>Owning an avatar</div>
							<div className={style.stageText}>
								<div />
								<span>Coming soon</span>
								<div />
							</div>
							{!isRegistered && (
								<Button
									classNames={[style.reserveButton]}
									onClick={controller.gameStartHandler}
									widht={buttonWidth}
									height={buttonHeight}
									brackets
								>
									Connect wallet
								</Button>
							)}
						</div>
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
});
