import React, { useEffect } from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';

import styles from 'components/pages/main/MainPreSale/WhitelistWithCounter/Whitelist.module.scss';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
// import { Button } from 'components/common/buttons/Button/Button';
import gradient1Svg from 'static/icons/MainPage/egg-sales-gradient-1.svg';
import gradient2Svg from 'static/icons/MainPage/preSaleMainScreen/stage-outline.svg';
import { controller } from 'controllers/RootController';
import { ReserveCard } from 'components/pages/main/MainPreSale/WhitelistWithCounter/components/ReserveCard/ReserveCard';
import SoldOut from 'components/pages/main/MainPreSale/WhitelistWithCounter/components/images/sold_out_big.png';
// import { Timer } from 'components/pages/main/MainPreSale/MainScreen/Timer/Timer';
import { PRESALE_AMOUNTS } from 'constants/constants';
import { langService } from 'services/LangService';
import { EAsyncState } from 'enum/async';
//import { Timer } from 'components/pages/main/MainPreSale/MainScreen/Timer/Timer';

export const Whitelist: React.FC = observer(() => {
	const {
		reserve,
		userAvailableEggsToBuyCount,
		userReservedEggs,
		presaleEggs,
		presaleEggsLoadingStatus,
	} = controller.home.reserveEggsController;

	const isRegistered = controller.currentUser.isRegistered();
	const isLoading = presaleEggsLoadingStatus === EAsyncState.PENDING;
	const { isPresaleDateNotExpired } = controller.home;

	const isSoldOut =
		presaleEggs.random.left !== undefined &&
		presaleEggs.epic.left !== undefined &&
		presaleEggs.legendary.left !== undefined
			? !(presaleEggs.random.left + presaleEggs.epic.left + presaleEggs.legendary.left)
			: false;

	// const onReserveClick = async () => {
	// 	setIsBuying(true);
	//
	// 	await reserve(eggsCountToReserved);
	//
	// 	setIsBuying(false);
	// };

	const eggReservationScroll = () => {
		const localItem = controller.storage.getItem('eggReservation');
		if (!localItem) return;

		const waitList = document.getElementById('main-wait-list');
		if (!waitList) return;

		controller.storage.removeItem('eggReservation');
		setTimeout(() => {
			const bodyCoordinates = document.body.getBoundingClientRect();
			const coordinates = waitList.getBoundingClientRect();

			window.scrollTo({
				top: coordinates.top - bodyCoordinates.top - 150,
				behavior: 'smooth',
			});
		}, 500);
	};

	useEffect(() => {
		eggReservationScroll();
	});

	return (
		<section className={styles.section} id={'main-wait-list'}>
			<ConstrainedBox>
				<div className={styles.wrapper}>
					{isSoldOut ? (
						<h2
							className={cx(
								styles.title,
								'headline-medium-font',
								'ravine-font-color'
							)}
						>
							<span
								className={cx(
									styles.title,
									'headline-medium-font',
									'night-font-color'
								)}
							>
								Final stage is{' '}
								<img
									src={SoldOut}
									className={cx(styles['soldOut'])}
									alt="Sold out"
								/>
								<img src={gradient1Svg} className={cx(styles['gradient__svg'])} />
							</span>
						</h2>
					) : (
						<h2
							className={cx(
								styles.title,
								'headline-medium-font',
								'ravine-font-color'
							)}
						>
							<span
								className={cx(
									styles.title,
									styles.titleColored,
									'headline-medium-font',
									'night-font-color'
								)}
							>
								Final stage{' '}
								<img
									src={gradient2Svg}
									className={cx(styles['gradient__svg__round'])}
								/>
							</span>
							<span
								className={cx(
									styles.title,
									'headline-medium-font',
									'night-font-color'
								)}
							>
								Egg reservation
							</span>
						</h2>
					)}
					{/* <h2 className={cx(styles.title, 'headline-medium-font', 'ravine-font-color')}>
						{langService.getTranslationByPath(
							'preSale',
							'MainPage',
							'Whitelist',
							'title2'
						)}{' '}
						<span
							className={cx(
								styles.title,
								styles.titleColored,
								'headline-medium-font',
								'night-font-color'
							)}
						>
							{langService.getTranslationByPath(
								'preSale',
								'MainPage',
								'Whitelist',
								'title3'
							)}
							<img src={Gradient} alt="" />
						</span>
					</h2> */}
					{isPresaleDateNotExpired && (
						<div className={styles.timerWrapper}>
							{/* <Timer theme={'bigBobble'} /> */}
						</div>
					)}
					<div className={styles.subTitleWrapper}>
						<div className={styles.subTitle}>
							Buying a Random Egg, means you will get one of our
							<span className={styles.commonType}>
								{langService.getTranslationByPath('dragon', 'type', 'common')}
							</span>
							<span className={styles.epicType}>
								{langService.getTranslationByPath('dragon', 'type', 'epic')}
							</span>
							or
							<span className={styles.legendaryType}>
								{langService.getTranslationByPath('dragon', 'type', 'legendary')}
							</span>{' '}
							Dragons from it. Each Dragons is a unique item of the 10k collection.
						</div>
					</div>
					<div className={styles.content}>
						<ReserveCard
							isMoreThanOneEggAvailable={userAvailableEggsToBuyCount.random > 0}
							isRegistered={isRegistered}
							eggPrice={presaleEggs.random.price}
							eggsLeft={presaleEggs.random.left}
							rarity={'random'}
							maxCount={PRESALE_AMOUNTS.random}
							onActionClick={reserve}
							isLocked={userReservedEggs.random.isLocked}
							userAvailableEggsCount={userAvailableEggsToBuyCount.random}
							eggsSold={presaleEggs.random.sold}
							eggsTotal={presaleEggs.random.total}
							isLoading={isLoading}
						/>
						<ReserveCard
							isMoreThanOneEggAvailable={userAvailableEggsToBuyCount.epic > 0}
							isRegistered={isRegistered}
							eggPrice={presaleEggs.epic.price}
							eggsLeft={presaleEggs.epic.left}
							rarity={'epic'}
							maxCount={PRESALE_AMOUNTS.epic}
							onActionClick={reserve}
							isLocked={userReservedEggs.epic.isLocked}
							userAvailableEggsCount={userAvailableEggsToBuyCount.epic}
							eggsSold={presaleEggs.epic.sold}
							eggsTotal={presaleEggs.epic.total}
							isLoading={isLoading}
						/>
						<ReserveCard
							isMoreThanOneEggAvailable={userAvailableEggsToBuyCount.legendary > 0}
							isRegistered={isRegistered}
							eggPrice={presaleEggs.legendary.price}
							eggsLeft={presaleEggs.legendary.left}
							rarity={'legendary'}
							maxCount={PRESALE_AMOUNTS.legendary}
							onActionClick={reserve}
							isLocked={userReservedEggs.legendary.isLocked}
							userAvailableEggsCount={userAvailableEggsToBuyCount.legendary}
							eggsSold={presaleEggs.legendary.sold}
							eggsTotal={presaleEggs.legendary.total}
							isLoading={isLoading}
						/>
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
});
