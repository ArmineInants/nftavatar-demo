import React, { useState } from 'react';
import Lottie from 'react-lottie-player';

import style from 'components/pages/main/MainPreSale/FinalStageLine/SaleStage/SaleStage.module.scss';

import coloredEgg from 'components/pages/main/MainPreSale/FinalStageLine/components/colored-egg.png';
import coloredEggBig from 'components/pages/main/MainPreSale/FinalStageLine/components/colored-egg-live.png';
import uncoloredEgg from 'components/pages/main/MainPreSale/FinalStageLine/components/uncolored-egg.png';
import ellipse from 'components/pages/main/MainPreSale/FinalStageLine/components/ellipse.png';
import soldOut from 'components/pages/main/MainPreSale/FinalStageLine/components/sold-out.png';
import flameLottie from 'static/lottie/card_embers.json';

import { GradientText } from 'components/common/GradientText/GradientText';
import cx from 'classnames';
import { Button } from 'components/common/buttons/Button/Button';
import { EDragonType } from 'enum/web3';
import { controller } from 'controllers/RootController';

export enum ESaleStageState {
	Pending,
	Live,
	SoldOut,
}

interface ISaleStage {
	state: ESaleStageState;
	price: number;
	quantity: number;
	onActionClick: (dragonType: EDragonType, eggsCount: number) => Promise<void>;
	userAvailableEggsToBuyCount: number;
	isLocked: boolean;
	bigLive?: boolean;
	buttonId: string;
	forMainPage?: boolean;
}

export const SaleStage: React.FC<ISaleStage> = ({
	state,
	price,
	quantity,
	onActionClick,
	userAvailableEggsToBuyCount,
	isLocked,
	buttonId,
	bigLive,
	forMainPage,
}) => {
	const [isBuying, setIsBuying] = useState(false);

	const onEggReserve = async () => {
		setIsBuying(true);
		try {
			await onActionClick(EDragonType.Unknown, 1);
		} catch (e) {
			setIsBuying(false);
		}
		setIsBuying(false);
	};
	if (state === ESaleStageState.Live) {
		return (
			<div className={cx(style.flameWrapper, !!forMainPage && style.forMainPage)}>
				<div
					className={style.liveWrapper}
					id={forMainPage ? 'liveWrapper-main' : 'liveWrapper'}
				>
					<div className={style.flameBgBig} />
					{/* <div className={style.gradientBg} /> */}
					<Lottie className={style.lottieFlame} loop animationData={flameLottie} play />
					<div className={bigLive ? style.eggImageBig : style.eggImage}>
						<img src={coloredEggBig} alt={'egg'} />
					</div>

					<div className={style.price}>
						{price.toFixed(2)} <span className={style.eth}>ETH</span>
					</div>

					<div className={style.liveText}>live</div>

					<div className={style.quantityWrapper}>
						<div className={style.quantityWrapper__title}>in quantity</div>
						<div className={cx(style.quantityWrapper__amount, 'ravine-font-color')}>
							{quantity}
						</div>
					</div>

					<div className={style.buttonWrapper}>
						<Button
							fullWidth
							onClick={onEggReserve}
							isLoading={isBuying || isLocked}
							id={buttonId}
						>
							Reserve Now
						</Button>
					</div>
				</div>
			</div>
		);
	}

	let disabledQuantity;
	switch (state) {
		case ESaleStageState.Pending: {
			if (price === 0.75) {
				disabledQuantity = 0;
			} else {
				disabledQuantity = quantity;
			}
			break;
		}
		case ESaleStageState.SoldOut: {
			if (price === 0.75) {
				disabledQuantity =
					controller.home.reserveEggsController.presaleEggs.random.sold || quantity;
			} else {
				disabledQuantity = quantity;
			}
			break;
		}
		default: {
			disabledQuantity = quantity;
			break;
		}
	}

	return (
		<div className={cx(style.wrapper, !!forMainPage && style.forMainPage)}>
			<div className={style.ellipse}>
				<img src={ellipse} alt={'ellipse'} />
			</div>

			<div className={style.eggImage}>
				<img
					src={state === ESaleStageState.Pending ? uncoloredEgg : coloredEgg}
					alt={'egg'}
				/>
			</div>

			<div className={style.price}>
				{price.toFixed(2)} <span className={style.eth}>ETH</span>
			</div>

			{state === ESaleStageState.SoldOut && (
				<div className={style.soldOutImage}>
					<img src={soldOut} alt={'sold-out'} />
				</div>
			)}

			<div className={style.quantityWrapper}>
				<div className={style.quantityWrapper__title}>in quantity</div>
				<div className={style.quantityWrapper__amount}>
					<GradientText>{disabledQuantity || '???'}</GradientText>
				</div>
			</div>
		</div>
	);
};
