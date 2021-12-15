import React, { useEffect } from 'react';
// import cx from 'classnames';
import { observer } from 'mobx-react-lite';

import styles from 'components/pages/main/MainPreSale/Whitelist/Whitelist.module.scss';
import { controller } from 'controllers/RootController';

// import { SoldBlock } from './components/SoldBlock';
//
// import { langService } from 'services/LangService';
//
// import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
//
// import { Button } from 'components/common/buttons/Button/Button';
//
// import Gradient from './components/images/elipse.svg';
// import ArrowUp from './components/images/arrowUp.svg';
// import ArrowDown from './components/images/arrowDown.svg';
//
// import { ReactComponent as InfoIcon } from 'static/icons/InfoIcon.svg';
//
// import { controller } from 'controllers/RootController';
// import { valueToPrecision } from 'utils/currency';
// import { EDragonType } from 'enum/web3';

export const Whitelist: React.FC = observer(() => {
	// const {
	// 	reserve,
	// 	userAvailableEggsCount,
	// 	shouldShowAvailableEggsCount,
	// 	eggsCountToReserved,
	// 	setReservedEggsCount,
	// 	eggPrice,
	// 	isLocked,
	// } = controller.home.reserveEggsController;

	// const [showTooltip, setShowTooltip] = useState(false);
	// const [isBuying, setIsBuying] = useState(false);

	// const isMoreThanOneEggAvailable = () => userAvailableEggsCount >= 1;
	// const isRegistered = controller.currentUser.isRegistered();
	//
	// const increaseAmount = () => {
	// 	setReservedEggsCount(eggsCountToReserved + 1);
	// };
	//
	// const decreaseAmount = () => {
	// 	setReservedEggsCount(eggsCountToReserved - 1);
	// };

	// const onReserveClick = async () => {
	// 	setIsBuying(true);
	//
	// 	await reserve(EDragonType.Unknown, eggsCountToReserved); // TODO прокидывать нужны тип дракона при реализации резервирования конкретных яиц. Пока что всегда рандом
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
			{/*<ConstrainedBox>*/}
			{/*	<div className={styles.wrapper}>*/}
			{/*		<h2 className={cx(styles.title, 'headline-medium-font', 'ravine-font-color')}>*/}
			{/*			{langService.getTranslationByPath(*/}
			{/*				'preSale',*/}
			{/*				'MainPage',*/}
			{/*				'Whitelist',*/}
			{/*				'title1'*/}
			{/*			)}*/}
			{/*		</h2>*/}
			{/*		<h2 className={cx(styles.title, 'headline-medium-font', 'ravine-font-color')}>*/}
			{/*			{langService.getTranslationByPath(*/}
			{/*				'preSale',*/}
			{/*				'MainPage',*/}
			{/*				'Whitelist',*/}
			{/*				'title2'*/}
			{/*			)}{' '}*/}
			{/*			<span*/}
			{/*				className={cx(*/}
			{/*					styles.title,*/}
			{/*					styles.titleColored,*/}
			{/*					'headline-medium-font',*/}
			{/*					'night-font-color'*/}
			{/*				)}*/}
			{/*			>*/}
			{/*				{langService.getTranslationByPath(*/}
			{/*					'preSale',*/}
			{/*					'MainPage',*/}
			{/*					'Whitelist',*/}
			{/*					'title3'*/}
			{/*				)}*/}
			{/*				<img src={Gradient} alt="" />*/}
			{/*			</span>*/}
			{/*		</h2>*/}
			{/*		<div className={styles.content}>*/}
			{/*			<div className={styles.content__image} />*/}
			{/*			<div className={styles.content__cartWrapper}>*/}
			{/*				<div className={styles.cart}>*/}
			{/*					<h1 className={cx('headline-small-font', 'ravine-font-color')}>*/}
			{/*						{langService.getTranslationByPath(*/}
			{/*							'preSale',*/}
			{/*							'MainPage',*/}
			{/*							'Whitelist',*/}
			{/*							'cartTitle'*/}
			{/*						)}*/}
			{/*					</h1>*/}
			{/*					{isMoreThanOneEggAvailable() || !isRegistered ? (*/}
			{/*						<>*/}
			{/*							<div className={styles.cart__counter}>*/}
			{/*								<div className={styles.amount}>*/}
			{/*									<div className={styles.input}>*/}
			{/*										/!* TODO нужна валидация на дробные числа *!/*/}
			{/*										<input*/}
			{/*											type="number"*/}
			{/*											value={eggsCountToReserved}*/}
			{/*											onChange={(event) =>*/}
			{/*												setReservedEggsCount(*/}
			{/*													parseInt(event.target.value)*/}
			{/*												)*/}
			{/*											}*/}
			{/*										/>*/}
			{/*										<div className={styles.input__controls}>*/}
			{/*											<div*/}
			{/*												className={styles.controlUp}*/}
			{/*												onClick={() => increaseAmount()}*/}
			{/*											>*/}
			{/*												<img src={ArrowUp} alt="" />*/}
			{/*											</div>*/}
			{/*											<div*/}
			{/*												className={styles.controlDown}*/}
			{/*												onClick={() => decreaseAmount()}*/}
			{/*											>*/}
			{/*												<img src={ArrowDown} alt="" />*/}
			{/*											</div>*/}
			{/*										</div>*/}
			{/*									</div>*/}
			{/*									<span className={styles.tip}>*/}
			{/*										{langService.getTranslationByPath(*/}
			{/*											'preSale',*/}
			{/*											'MainPage',*/}
			{/*											'Whitelist',*/}
			{/*											'maximumEggsMsg'*/}
			{/*										)}{' '}*/}
			{/*										{shouldShowAvailableEggsCount &&*/}
			{/*											langService.getTranslationText(*/}
			{/*												(path) =>*/}
			{/*													path(*/}
			{/*														'preSale',*/}
			{/*														'MainPage',*/}
			{/*														'Waitlist',*/}
			{/*														isMoreThanOneEggAvailable()*/}
			{/*															? 'userEggsLeft2'*/}
			{/*															: 'userEggsLeft1'*/}
			{/*													),*/}
			{/*												(t) =>*/}
			{/*													t(userAvailableEggsCount.toString())*/}
			{/*											)}*/}
			{/*									</span>*/}
			{/*								</div>*/}
			{/*								<div className={styles.price}>*/}
			{/*									<span>*/}
			{/*										{langService.getTranslationByPath(*/}
			{/*											'preSale',*/}
			{/*											'MainPage',*/}
			{/*											'Whitelist',*/}
			{/*											'pricePerEgg'*/}
			{/*										)}*/}
			{/*									</span>*/}
			{/*									<h1*/}
			{/*										className={cx(*/}
			{/*											'headline-semi-small-font',*/}
			{/*											'ravine-font-color'*/}
			{/*										)}*/}
			{/*									>*/}
			{/*										{valueToPrecision(eggPrice, 2)} ETH*/}
			{/*									</h1>*/}
			{/*								</div>*/}
			{/*							</div>*/}
			{/*							<div className={styles.cart__summary}>*/}
			{/*								<div className={styles.summaryRow}>*/}
			{/*									<div className={styles.summaryLabel}>*/}
			{/*										<span>*/}
			{/*											{eggsCountToReserved > 1*/}
			{/*												? `${eggsCountToReserved} Eggs`*/}
			{/*												: `1 Egg`}*/}
			{/*										</span>*/}
			{/*										<div*/}
			{/*											className={styles.tooltipTrigger}*/}
			{/*											onMouseEnter={() => setShowTooltip(true)}*/}
			{/*											onMouseLeave={() => setShowTooltip(false)}*/}
			{/*											onTouchStart={() => setShowTooltip(true)}*/}
			{/*											onTouchCancel={() => setShowTooltip(false)}*/}
			{/*										>*/}
			{/*											{showTooltip && (*/}
			{/*												<>*/}
			{/*													<div*/}
			{/*														className={cx(*/}
			{/*															styles.tooltipWrapper,*/}
			{/*															'body-small-font'*/}
			{/*														)}*/}
			{/*													>*/}
			{/*														{langService.getTranslationByPath(*/}
			{/*															'preSale',*/}
			{/*															'MainPage',*/}
			{/*															'Whitelist',*/}
			{/*															'tooltip',*/}
			{/*															'text'*/}
			{/*														)}*/}
			{/*													</div>*/}
			{/*													<div*/}
			{/*														className={*/}
			{/*															styles.tooltipTriangle*/}
			{/*														}*/}
			{/*													/>*/}
			{/*												</>*/}
			{/*											)}*/}
			{/*											<InfoIcon*/}
			{/*												width={14}*/}
			{/*												height={14}*/}
			{/*												fill={'#414379'}*/}
			{/*											/>*/}
			{/*										</div>*/}
			{/*									</div>*/}
			{/*									<div className={styles.delimeter} />*/}
			{/*									<div className={styles.summaryLabel}>*/}
			{/*										{valueToPrecision(*/}
			{/*											eggsCountToReserved * eggPrice,*/}
			{/*											2*/}
			{/*										)}{' '}*/}
			{/*										ETH*/}
			{/*									</div>*/}
			{/*								</div>*/}
			{/*								<div className={styles.totalRow}>*/}
			{/*									<div>Total</div>*/}
			{/*									<div>*/}
			{/*										{valueToPrecision(*/}
			{/*											eggsCountToReserved * eggPrice,*/}
			{/*											2*/}
			{/*										)}{' '}*/}
			{/*										ETH*/}
			{/*									</div>*/}
			{/*								</div>*/}
			{/*							</div>*/}
			{/*							<Button*/}
			{/*								classNames={[styles.reserveButton]}*/}
			{/*								buttonType="void"*/}
			{/*								size="large"*/}
			{/*								fontSize="large"*/}
			{/*								fullWidth={true}*/}
			{/*								icon*/}
			{/*								elevation*/}
			{/*								onClick={async () => await onReserveClick()}*/}
			{/*								isLoading={isBuying || isLocked}*/}
			{/*							>*/}
			{/*								{langService.getTranslationByPath(*/}
			{/*									'preSale',*/}
			{/*									'MainPage',*/}
			{/*									'Whitelist',*/}
			{/*									'reserveBtn'*/}
			{/*								)}*/}
			{/*							</Button>*/}
			{/*						</>*/}
			{/*					) : (*/}
			{/*						<SoldBlock />*/}
			{/*					)}*/}
			{/*				</div>*/}
			{/*			</div>*/}
			{/*		</div>*/}
			{/*	</div>*/}
			{/*</ConstrainedBox>*/}
		</section>
	);
});
