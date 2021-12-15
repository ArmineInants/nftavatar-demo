import React from 'react';

import { Stage } from 'components/pages/main/MainPreSale/Stages/Stage/Stage';
import styles from 'components/pages/main/MainPreSale/Stages/StageLine/StageLine.module.scss';
import { EGGS_STAGING_CONFIG } from 'constants/constants';
import { controller } from 'controllers/RootController';
import { observer } from 'mobx-react-lite';

export const StageLine: React.FC = observer(() => {
	const isSalesStarted = !controller.home.isPresaleDateNotExpired;
	const presaleEggs = controller.home.reserveEggsController.presaleEggs;

	return (
		<div className={styles.stages}>
			{Object.keys(EGGS_STAGING_CONFIG).map((key: any) => {
				let isActive = false;
				const stageNumber = Number(key);
				if (stageNumber === Object.keys(EGGS_STAGING_CONFIG).length) {
					isActive = true;
				}
				const stage: any = isActive ? presaleEggs : EGGS_STAGING_CONFIG[String(key)];
				// const stage: any = EGGS_STAGING_CONFIG[String(key)];
				const total =
					(stage.random?.total || 0) +
					(stage.epic?.total || 0) +
					(stage.legendary?.total || 0);
				const left =
					typeof stage.random.left == 'number' &&
					typeof stage.epic.left == 'number' &&
					typeof stage.legendary.left == 'number'
						? stage.random.left + stage.epic.left + stage.legendary.left
						: undefined;

				return (
					<>
						<Stage
							key={key}
							title={`Reservation stage ${key}`}
							eggs={stage}
							isSalesCompleted={!isActive || left === 0}
							showSoon={isActive && !isSalesStarted}
							stageNumber={stageNumber}
							isActive={isActive}
							total={total}
							left={left}
						/>
						{isActive && left === 0 && (
							<Stage
								key={`${key}-2`}
								title={`Reservation stage ${stageNumber + 1}`}
								eggs={stage}
								isSalesCompleted={false}
								showSoon={true}
								stageNumber={stageNumber + 1}
								isActive={isActive}
								total={0}
								left={0}
							/>
						)}
					</>
				);
			})}
			<Stage title="Mint" stageNumber={0} isActive={false} total={0} left={0} />
		</div>
	);
});
