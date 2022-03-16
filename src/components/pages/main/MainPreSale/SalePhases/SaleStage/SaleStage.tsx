import React from 'react';

import style from 'components/pages/main/MainPreSale/SalePhases/SaleStage/SaleStage.module.scss';
import soldout from './assets/soldOut-badge.png';


import cx from 'classnames';
import { ESaleStageState } from 'controllers/presale/ReserveController';

interface ISaleStage {
	state: ESaleStageState;
	price: number;
	quantity: number;
	forMainPage?: boolean;
}

export const SaleStage: React.FC<ISaleStage> = ({
	state,
	price,
	quantity,
	forMainPage,
}) => {
	if (state === ESaleStageState.Live) {
		return (
			<div className={cx(style.flameWrapper, !!forMainPage && style.forMainPage)}>
				<div
					className={style.liveWrapper}
				>
					<div>{quantity}</div>
					<div>{price}</div>

				</div>
			</div>
		);
	}

	return (
		<div className={cx(style.wrapper, !!forMainPage && style.forMainPage)}>
			{state === ESaleStageState.SoldOut &&
				<img className={style.soldOutImage} src={soldout} alt={'sold out'} />
			}
			<div>{quantity}</div>
			<div>{price}</div>
		</div>
	);
};
