import React from 'react';

import styles from 'components/pages/main/MainPreSale/WhitelistWithCounter/components/SoldOutBlock/SoldOutBlock.module.scss';
import Image from 'components/pages/main/MainPreSale/WhitelistWithCounter/components/images/sold-out.png';
// import { langService } from 'services/LangService';

interface ISoldOutBlock {
	eggsSold?: number;
}

export const SoldOutBlock: React.FC<ISoldOutBlock> = ({ eggsSold }) => {
	return (
		<div className={styles.soldOutBlock}>
			<img src={Image} alt="" />
			<p>Eggs sold</p>
			<span>{typeof eggsSold === 'number' ? eggsSold : '???'}</span>
		</div>
	);
};
