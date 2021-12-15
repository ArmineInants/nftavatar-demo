import React from 'react';
import cx from 'clsx';

import { EEggType } from 'interfaces/Egg';

import RareEgg from './eggsImages/rare.png';
// import EpicEgg from './eggsImages/epic.png';
// import LegendaryEgg from './eggsImages/legendary.png';
// import RandomEgg from './eggsImages/random.png';

import styles from 'components/egg/EggStubCard/EggStubCard.module.scss';

interface EggStubCardProps {
	type?: EEggType;
}

export const EggStubCard: React.FC<EggStubCardProps> = ({ type }) => {
	return (
		<div
			className={cx(
				styles.card
				// type === EEggType.Legendary && styles['card--glowOrange'],
				// type === EEggType.Rare && styles['card--glowBlue'],
				// type === EEggType.Epic && styles['card--glowViolet']
			)}
		>
			{type === EEggType.Rare && <img src={RareEgg} alt="cryptodragons nft egg" />}
		</div>
	);
};
