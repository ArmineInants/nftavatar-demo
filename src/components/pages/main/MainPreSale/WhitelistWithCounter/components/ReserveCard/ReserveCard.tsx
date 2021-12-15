import React, { useState } from 'react';
import cx from 'classnames';

import styles from 'components/pages/main/MainPreSale/WhitelistWithCounter/components/ReserveCard/ReserveCard.module.scss';
import { langService } from 'services/LangService';
import { valueToPrecision } from 'utils/currency';
import { SoldBlock } from 'components/pages/main/MainPreSale/WhitelistWithCounter/components/SoldBlock/SoldBlock';
import { capitalizeFirstLetter } from 'utils/capitalize';
import { Button } from 'components/common/buttons/Button/Button';
import { RightArrowIcon } from 'components/common/icons/RightArrowIcon';

import PlusIcon from 'components/pages/main/MainPreSale/WhitelistWithCounter/components/images/plusIcon.svg';
import MinusIcon from 'components/pages/main/MainPreSale/WhitelistWithCounter/components/images/minusIcon.svg';
import randomEggs from 'components/pages/main/MainPreSale/WhitelistWithCounter/components/images/random_eggs.png';
import epicEggs from 'components/pages/main/MainPreSale/WhitelistWithCounter/components/images/epic_eggs.png';
import legendaryEggs from 'components/pages/main/MainPreSale/WhitelistWithCounter/components/images/legendary_eggs.png';
// import { controller } from 'controllers/RootController';
import { EDragonType } from 'enum/web3';
import { SoldOutBlock } from 'components/pages/main/MainPreSale/WhitelistWithCounter/components/SoldOutBlock/SoldOutBlock';
import { controller } from 'controllers/RootController';
import { Loader } from 'components/common/Loader/Loader';

interface IReserveCard {
	isMoreThanOneEggAvailable: boolean;
	isRegistered: boolean;
	isLoading: boolean;
	isLocked: boolean;
	eggPrice?: number;
	eggsLeft?: number;
	eggsSold?: number;
	maxCount: number;
	eggsTotal?: number;
	rarity: 'random' | 'epic' | 'legendary';
	userAvailableEggsCount: number;
	onActionClick: (dragonType: EDragonType, eggsCount: number) => Promise<void>;
}

export const ReserveCard: React.FC<IReserveCard> = (props) => {
	const {
		isMoreThanOneEggAvailable,
		isRegistered,
		isLoading,
		eggPrice,
		rarity,
		eggsLeft,
		maxCount,
		onActionClick,
		isLocked,
		userAvailableEggsCount,
		eggsSold,
		eggsTotal,
	} = props;
	// const { availabilityMessagge } = controller.home;

	const [reservedEggsCount, setReservedEggsCount] = useState(1);
	const [isBuying, setIsBuying] = useState(false);

	const increaseAmount = () => {
		if (eggsLeft && reservedEggsCount + 1 > eggsLeft) {
			return;
		}
		if (isRegistered) {
			reservedEggsCount < userAvailableEggsCount &&
				reservedEggsCount < maxCount &&
				setReservedEggsCount(reservedEggsCount + 1);

			if (reservedEggsCount === maxCount - 1) {
				controller.toast.makeToast(
					`You cannot have more than ${maxCount} eggs of this type`,
					'error'
				);
			}
		} else {
			reservedEggsCount < maxCount && setReservedEggsCount(reservedEggsCount + 1);
		}
	};

	const decreaseAmount = () => {
		reservedEggsCount > 1 && setReservedEggsCount(reservedEggsCount - 1);
	};

	const onEggReserve = async () => {
		setIsBuying(true);
		try {
			await onActionClick(
				rarity === 'random'
					? EDragonType.Unknown
					: rarity === 'epic'
					? EDragonType.Epic20
					: EDragonType.Legendary,
				reservedEggsCount
			);
		} catch (e) {
			setIsBuying(false);
		}
		setIsBuying(false);
	};

	return (
		<div className={styles.cartWrapper}>
			<div className={cx(styles.cart)}>
				<div
					className={cx(
						styles.borderBgWrapper,
						rarity === 'random' && styles.borderLegendary
					)}
				>
					<div className={cx(styles.borderBgInnerWrapper)}>
						<div className={styles.dragonImage}>
							<img
								src={
									rarity === 'random'
										? randomEggs
										: rarity === 'epic'
										? epicEggs
										: legendaryEggs
								}
								alt={'Egg'}
							/>
						</div>
						<div className={styles.rarityBobbleWrapper}>
							<div
								className={cx(
									styles.rarityBobble,
									styles[`rarityBobble__${rarity}`]
								)}
							>
								{capitalizeFirstLetter(rarity)}
							</div>
						</div>
						<div className={styles.content}>
							{isLoading ? (
								<div className={styles.loaderContainer}>
									<Loader size={70} />
								</div>
							) : (
								<>
									<h1 className={cx(styles.title, 'ravine-font-color')}>
										{typeof eggPrice == 'number' ? eggPrice : '???'}
										<span className={styles.eth}>ETH</span>
									</h1>
									<div className={styles.description}>
										{rarity === 'random' ? (
											<span>
												<div
													className={cx(
														styles.quantityLimitedText,
														'highlight-font-color-secondary'
													)}
												>
													QUANTITY IS LIMITED
												</div>
												From Random Eggs you may get
												<br />
												<span className={styles.descriptionBold}>90</span> -
												Legendary Dragons
												<br />
												<span className={styles.descriptionBold}>
													990
												</span>{' '}
												- Epic Dragons
												<br />
												<span className={styles.descriptionBold}>
													8,900
												</span>{' '}
												- Common Dragons
												<br />
											</span>
										) : (
											langService.getTranslationByPath(
												'preSale',
												'MainPage',
												'Whitelist',
												'cartDescription',
												rarity
											)
										)}
									</div>
									{typeof eggsLeft == 'number' && eggsLeft < 1 ? (
										<SoldOutBlock eggsSold={eggsSold} />
									) : !isMoreThanOneEggAvailable &&
									  isRegistered &&
									  typeof eggsLeft == 'number' &&
									  typeof eggsTotal == 'number' ? (
										<SoldBlock
											eggsLeftAmount={eggsLeft}
											totalEggsAmount={eggsTotal}
											maxCount={maxCount}
										/>
									) : (
										<>
											<div className={styles.cart__counter}>
												<button
													onClick={decreaseAmount}
													className={styles.cart__counter__controlButton}
													disabled={reservedEggsCount <= 1}
													title={
														reservedEggsCount <= 1
															? 'You cannot select less than 1 Egg'
															: undefined
													}
												>
													<img src={MinusIcon} alt={'-'} />
												</button>
												<div className={styles.cart__counter__number}>
													{reservedEggsCount}
												</div>
												<button
													onClick={increaseAmount}
													className={styles.cart__counter__controlButton}
													disabled={reservedEggsCount === maxCount}
													title={
														reservedEggsCount === maxCount
															? `You cannot select more than ${maxCount} Eggs`
															: undefined
													}
												>
													<img src={PlusIcon} alt={'+'} />
												</button>
											</div>
											<div className={styles.counterTipWrapper}>
												<span className={styles.counterTip}>
													{rarity === 'random' &&
														langService.getTranslationByPath(
															'preSale',
															'MainPage',
															'Whitelist',
															'maximumEggsMsg'
														)}
												</span>
												{userAvailableEggsCount < maxCount &&
													isRegistered && (
														<span className={styles.counterTip}>
															{`You can buy only ${userAvailableEggsCount} eggs`}
														</span>
													)}
											</div>
											<div className={styles.cart__summary}>
												<div className={styles.totalRow}>
													<div>Total</div>
													<div>
														{typeof eggPrice === 'number'
															? valueToPrecision(
																	reservedEggsCount * eggPrice,
																	2
															  )
															: '???'}{' '}
														ETH
													</div>
												</div>
											</div>
											<Button
												classNames={[styles.reserveButton]}
												buttonType="default"
												size="large"
												fontSize="large"
												title={langService.getTranslationByPath(
													'preSale',
													'MainPage',
													'Whitelist',
													'availabilityTip'
												)}
												fullWidth={true}
												icon={{
													component: (
														<RightArrowIcon
															fill="#97979B"
															width={18}
															height={18}
														/>
													),
													side: 'right',
													gap: 10,
												}}
												elevation
												onClick={onEggReserve}
												isLoading={isBuying || isLocked}
												id={'Reserve ' + rarity}
											>
												{langService.getTranslationByPath(
													'preSale',
													'MainPage',
													'Whitelist',
													'reserveBtn'
												)}
											</Button>
											{/*<div className={styles.timer}>*/}
											{/*	<Timer theme={'darkBobble'} />*/}
											{/*</div>*/}
											<div className={styles.availabilityTip}>
												{langService.getTranslationByPath(
													'preSale',
													'MainPage',
													'Whitelist',
													'availabilityTip'
												)}
											</div>
											<div className={styles.eggsLeft}>
												{typeof eggsLeft === 'number'
													? `${eggsLeft}/${eggsTotal}`
													: '???'}{' '}
												<span
													className={cx(
														'body-medium-font',
														'simple-font-color'
													)}
												>
													{eggsLeft === 1 ? 'Egg' : 'Eggs'}
												</span>
											</div>
										</>
									)}
								</>
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};
