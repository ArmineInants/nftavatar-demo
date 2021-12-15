import React from 'react';
import { observer } from 'mobx-react-lite';

import style from 'components/pages/main/MainPreSale/FinalStageLine/FinalStageLine.module.scss';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { SaleStageLine } from 'components/pages/main/MainPreSale/FinalStageLine/SaleStageLine/SaleStageLine';
import { controller } from 'controllers/RootController';

export const FinalStageLine: React.FC = observer(() => {
	const { finalStageSteps } = controller.home.reserveEggsController;

	return (
		<section className={style.section} id={'presale-stages'}>
			<ConstrainedBox boxClass={style.boxClass}>
				<div className={style.title}>
					Manage to buy a <br /> <span className={style.highlightedWord}>Random</span>
					egg at the <span className={'night-font-color'}>final stage</span> of the
					reservation
				</div>

				<div className={style.description}>
					As 500 eggs are sold, the price will increase by 0.05 ETH
				</div>

				<div className={style.box}>
					<div className={style.innerBox}>
						<div className={style.content}>
							<SaleStageLine stages={finalStageSteps} />
						</div>
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
});
