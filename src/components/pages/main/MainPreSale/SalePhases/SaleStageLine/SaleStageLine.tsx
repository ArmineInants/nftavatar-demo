import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/SalePhases/SaleStageLine/SaleStageLine.module.scss';

import { observer } from 'mobx-react-lite';
import { SaleStage } from '../SaleStage/SaleStage';
import { ESaleStageState } from 'controllers/presale/ReserveController';

interface ISaleStageLine {
	stages: {
		state: ESaleStageState;
		price: number;
		quantity: number;
	}[];
	forMainPage?: boolean;
}

export const SaleStageLine: React.FC<ISaleStageLine> = observer(({ stages, forMainPage }) => {


	return (
		<div
			className={cx(style.scrollWrapper, { [style.notFullScreen]: !!forMainPage })}
			id={forMainPage ? 'stages-wrapper-main' : 'stages-wrapper'}
		>
			<div className={style.wrapper}>
				{stages.map((stage) => (
					<SaleStage
						key={stage.price}
						state={stage.state}
						price={stage.price}
						quantity={stage.quantity}
						forMainPage={forMainPage}
					/>
				))}

				{/* <div className={style.ethStepsContainer}>
					<img src={ethStep} className={style.ethStepsContainer__1} alt={''} />
					<img src={ethStep} alt={''} />
				</div> */}
			</div>
		</div>
	);
});
