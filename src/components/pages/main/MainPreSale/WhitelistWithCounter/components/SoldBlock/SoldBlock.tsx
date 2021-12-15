import React from 'react';

import styles from 'components/pages/main/MainPreSale/WhitelistWithCounter/components/SoldBlock/SoldBlock.module.scss';

import Image from 'components/pages/main/MainPreSale/WhitelistWithCounter/components/images/eggsReserved.png';

import { langService } from 'services/LangService';

interface ISoldBlock {
	totalEggsAmount: number;
	eggsLeftAmount: number;
	maxCount: number;
}

export const SoldBlock: React.FC<ISoldBlock> = ({ totalEggsAmount, eggsLeftAmount, maxCount }) => {
	return (
		<div className={styles.soldBlock}>
			<img src={Image} alt="" />
			<h1>{maxCount === 1 ? `You have 1 Egg` : `You have ${maxCount} Eggs`}</h1>
			<span>
				{langService.getTranslationByPath(
					'preSale',
					'MainPage',
					'Waitlist',
					'eggsLimitMsg'
				)}
			</span>
			<div className={styles.eggsLeft}>
				{eggsLeftAmount}/{totalEggsAmount}
			</div>
		</div>
	);
};
