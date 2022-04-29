import React from 'react';

import style from 'components/pages/main/MainPreSale/SalePhases/SaleStage/SaleStage.module.scss';
import soldout from './assets/soldOut-badge.png';


import cx from 'classnames';
import { ESaleStageState } from 'controllers/presale/ReserveController';
import { numberWithSpaces } from 'utils/numbers';
import { viewportScrollTo } from 'utils/viewport';
import Image from 'components/common/Image';
import image from './assets/active-step-img.png';
import image2x from './assets/active-step-img@2x.png';
import imageWebp from './assets/active-step-img.webp';
import imageWebp2x from './assets/active-step-img@2x.webp';

interface ISaleStage {
	state: ESaleStageState;
	price: number;
	quantity: number;
	isActive?: boolean;
	title?: string;
	forMainPage?: boolean;
}

export const SaleStage: React.FC<ISaleStage> = ({
	state,
	price,
	quantity,
	isActive,
	title,
	forMainPage,
}) => {
	if (state === ESaleStageState.Live || isActive) {
		return (
			<div
				className={cx(style.wrapper, style.liveWrapper, !!forMainPage && style.fullScreenLive )}
				onClick={() => viewportScrollTo('avatar-reservation')}
			>
				{!!forMainPage &&
					<div className={style.avatarWrap}>
						<Image
							className={style.image}
							alt="illustration"
							desktop={image}
							desktop2x={image2x}
							desktopWebp={imageWebp}
							desktopWebp2x={imageWebp2x}
						/>
					</div>
				}
				{/* {!forMainPage && state === ESaleStageState.Live &&
					<div />
				} */}
				<div className={style.title}>
					{state === ESaleStageState.Pending && isActive ? <div className={style.soon}>{title || 'Soon'}</div> : <div className={style.liveTitle}><div className={style.round} />live</div>}
				</div>
				{/* {state !== ESaleStageState.Live && */}
					<div>
						<div className={style.amount}>
							<div className={style.amountShadow}>
								{numberWithSpaces(quantity)}
							</div>
							<div className={style.amountWrapper}>
								{numberWithSpaces(quantity)}
							</div>
						</div>
						<div className={style.novatars}>Novatars</div>
					</div>
				{/* } */}
				<div className={style.price}>{price} <span className={style.priceText}>Price</span></div>
			</div>
		);
	}

	return (
		<div className={cx(style.wrapper)}>
			{state === ESaleStageState.SoldOut &&
				<div className={style.soldOutImage}>
					<img className={style.soldOutImage} src={soldout} alt={'sold out'} />
				</div>
			}
			{state === ESaleStageState.Pending &&
				<div className={style.soon}>Soon...</div>
			}
			<div>
				<div className={style.amount} data-number={numberWithSpaces(quantity)}>
					<div className={style.amountWrapper}>
						{numberWithSpaces(quantity)}
					</div>
				</div>
				<div className={style.novatars}>Novatars</div>
			</div>
			<div className={style.price}>{price} <span className={style.priceText}>Price</span></div>
		</div>
	);
};
