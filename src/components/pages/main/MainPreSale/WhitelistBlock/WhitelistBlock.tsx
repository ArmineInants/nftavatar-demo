import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/WhitelistBlock/WhitelistBlock.module.scss';

// import {ReactComponent as Border} from './components/whitelist-border.svg';
import block from './components/whitelistBlock.png';
import blockTablet from './components/Whitelist-tablet.png';
import blockMob from './components/Whitelist-mob.png';
// import PlusIcon from 'components/pages/main/MainPreSale/WhitelistWithCounter/components/images/plusIcon.svg';
// import MinusIcon from 'components/pages/main/MainPreSale/WhitelistWithCounter/components/images/minusIcon.svg';
// import eclipse from 'static/images/MainPage/pre-sale-eclipse/eclipse-round.svg';

// import { ReactComponent as TwitterIoon } from 'static/icons/Socials/dark/twitter.svg';

// import { langService } from 'services/LangService';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { controller } from 'controllers/RootController';
// import { isMobileOrTabletWidth, isMobileWidth } from 'utils/responsive';
// import { langService } from 'services/LangService';
import { Button } from 'components/common/buttons/Button/Button';
// import {ReactComponent as Box} from './components/mini-box.svg';
import { observer } from 'mobx-react-lite';

export const WhitelistBlock: React.FC = observer(() => {
	// const [reservedEggsCount, setReservedEggsCount] = useState(1);
	// const [isBuying, setIsBuying] = useState(false);
	const isRegistered = controller.currentUser.isRegistered();
	// const eggsLeft = 5;
	// const maxCount = 5;

	// const buttonWidth = !isMobileWidth() && isMobileOrTabletWidth() ? 224 : 181;
	// const buttonHeight = !isMobileWidth() && isMobileOrTabletWidth()  ? 64 : 48;

	// const increaseAmount = () => {
	// 	if (eggsLeft && reservedEggsCount + 1 > eggsLeft) {
	// 		return;
	// 	}
	// 	if (isRegistered) {
	// 		// reservedEggsCount < userAvailableEggsCount &&
	// 		// 	reservedEggsCount < maxCount &&
	// 		// 	setReservedEggsCount(reservedEggsCount + 1);
	// 		reservedEggsCount < 5 &&
	// 			setReservedEggsCount(reservedEggsCount + 1);

	// 		if (reservedEggsCount === 4) {
	// 			controller.toast.makeToast(
	// 				`You cannot have more than ${5} avatars per wallet`,
	// 				'error'
	// 			);
	// 		}
	// 	} else {
	// 		reservedEggsCount < 5 && setReservedEggsCount(reservedEggsCount + 1);
	// 	}
	// };

	// const decreaseAmount = () => {
	// 	reservedEggsCount > 1 && setReservedEggsCount(reservedEggsCount - 1);
	// };

	// const onEggReserve = async () => {
	// 	controller.toast.makeToast(
	// 		`Reservation is not available now`,
	// 		'error'
	// 	);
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
	// };
	return (
		<section className={style.section} id={'avatar-reservation'}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.wrapper}>
					{/* <img src={eclipse} alt={''} className={style.eclipse} /> */}
					<div className={style.titleBlock}>
						<h1 className={cx(style.title, 'headline-semi-large-font')}>Wish List</h1>
						<p className={cx('body-font-20', style.description)}>
							Connect your wallet and add your email address to be included in our
							wishlist. Stay tuned! You will be contacted an hour before the start of
							sales!
						</p>
					</div>
					<div className={style.content}>
						{/* <Border className={style.borderSvg} /> */}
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
						<div className={style.leftBlock}>
							{!isRegistered && (
								<Button
									classNames={[style.connectButton]}
									onClick={controller.gameStartHandler}
									// widht={buttonWidth}
									// height={buttonHeight}
									// isLoading={isBuying || isLocked}
									// id={'Reserve ' + rarity}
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
