import React from 'react';

import style from 'components/pages/main/MainPreSale/FinalStageLine/SaleStageLine/SaleStageLine.module.scss';

import {
	ESaleStageState,
	SaleStage,
} from 'components/pages/main/MainPreSale/FinalStageLine/SaleStage/SaleStage';

import { controller } from 'controllers/RootController';

import ellipse from 'components/pages/main/MainPreSale/FinalStageLine/components/ellipse.png';
import ethStep from 'components/pages/main/MainPreSale/FinalStageLine/components/plus-eth-step.png';
import { observer } from 'mobx-react-lite';
import cx from 'classnames';
import { EGGS_STAGING_CONFIG } from 'constants/constants';
import { StageNew } from '../../Stages/StageNew/StageNew';

interface ISaleStageLine {
	stages: {
		state: ESaleStageState;
		price: number;
		quantity: number;
	}[];
	forMainPage?: boolean;
}

const PublicSale: React.FC = () => {
	return (
		<div className={style.publicSaleWrapper}>
			<div className={style.ellipse}>
				<img src={ellipse} alt={'ellipse'} />
			</div>

			<div className={style.publicSaleWrapper__title}>Public Sale</div>
			{/* <div className={style.publicSaleWrapper__date}>December 24th</div> */}
			<div className={style.publicSaleWrapper__description}>all for</div>
			<div className={style.publicSaleWrapper__price}>
				1.50 <span className={style.publicSaleWrapper__price__eth}>ETH</span>
			</div>
		</div>
	);
};

export const SaleStageLine: React.FC<ISaleStageLine> = observer(({ stages, forMainPage }) => {
	const { reserve, userAvailableEggsToBuyCount, userReservedEggs } =
		controller.home.reserveEggsController;

	return (
		<div
			className={cx(style.scrollWrapper, { [style.notFullScreen]: !!forMainPage })}
			id={forMainPage ? 'stages-wrapper-main' : 'stages-wrapper'}
		>
			<div className={style.wrapper}>
				<div className={style.theLine} />
				{!!forMainPage && (
					<>
						<StageNew
							forMainPage={true}
							eggs={EGGS_STAGING_CONFIG['1']}
							stageNumber={1}
							total={500}
						/>
						<StageNew
							forMainPage={true}
							eggs={EGGS_STAGING_CONFIG['2']}
							stageNumber={2}
							total={1000}
						/>
					</>
				)}
				{stages.map((stage) => (
					<SaleStage
						key={stage.price}
						state={stage.state}
						price={stage.price}
						quantity={stage.quantity}
						onActionClick={reserve}
						buttonId={'Reserve Now 2'}
						userAvailableEggsToBuyCount={userAvailableEggsToBuyCount.random}
						isLocked={userReservedEggs.random.isLocked}
						forMainPage={forMainPage}
					/>
				))}

				<div className={style.ethStepsContainer}>
					<img src={ethStep} className={style.ethStepsContainer__1} alt={''} />
					<img src={ethStep} alt={''} />
					<img src={ethStep} className={style.ethStepsContainer__3} alt={''} />
					<img src={ethStep} className={style.ethStepsContainer__4} alt={''} />
				</div>

				<PublicSale />
			</div>
		</div>
	);
});
