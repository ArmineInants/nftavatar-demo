import React from 'react';

import styles from './SoldBlock.module.scss';

import Image from './images/eggsReserved.png';

import { langService } from 'services/LangService';

export const SoldBlock: React.FC = () => {
	return (
		<div className={styles.soldBlock}>
			<img src={Image} alt="" />
			<h1>
				{langService.getTranslationByPath(
					'preSale',
					'MainPage',
					'Waitlist',
					'eggsLimitTitle'
				)}
			</h1>
			<span>
				{langService.getTranslationByPath(
					'preSale',
					'MainPage',
					'Waitlist',
					'eggsLimitMsg'
				)}
			</span>
		</div>
	);
};
