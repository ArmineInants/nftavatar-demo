import React from 'react';

import styles from 'components/egg/EggStubCardScroller/NovatarStubCard.module.scss';

import Type1 from 'components/egg/EggStubCardScroller/eggsImages/Avatar1.png';
import Type2 from 'components/egg/EggStubCardScroller/eggsImages/Avatar2.png';
import Type3 from 'components/egg/EggStubCardScroller/eggsImages/Avatar3.png';
import Type4 from 'components/egg/EggStubCardScroller/eggsImages/Avatar4.png';
import Type5 from 'components/egg/EggStubCardScroller/eggsImages/Avatar5.png';
import Type6 from 'components/egg/EggStubCardScroller/eggsImages/Avatar6.png';
import Type7 from 'components/egg/EggStubCardScroller/eggsImages/Avatar7.png';
import Type8 from 'components/egg/EggStubCardScroller/eggsImages/Avatar8.png';
import Type9 from 'components/egg/EggStubCardScroller/eggsImages/Avatar9.png';
import Type10 from 'components/egg/EggStubCardScroller/eggsImages/Avatar10.png';
import Type11 from 'components/egg/EggStubCardScroller/eggsImages/Avatar11.png';
import Type12 from 'components/egg/EggStubCardScroller/eggsImages/Avatar12.png';
import { ReactComponent as BracketIcon } from 'static/icons/Bracket.svg';

const imageUrls = {
	1: Type1,
	2: Type2,
	3: Type3,
	4: Type4,
	5: Type5,
	6: Type6,
	7: Type7,
	8: Type8,
	9: Type9,
	10: Type10,
	11: Type11,
	12: Type12,
};

interface EggStubCardProps {
	skin: number;
}

const getSkinImage = (skin: number): string => {
	// TODO: Разобраться с типизацией
	return (imageUrls as any)[skin] as string;
};

export const NovatarStubCard: React.FC<EggStubCardProps> = ({ skin }) => {
	return (
		<div
			className={styles.novatarStubCard}
		>
			<BracketIcon className={styles.novatarStubCard__bracketLeft} />
			<img src={getSkinImage(skin)} alt="novatar" className={styles.novatarStubCard__image} />
			<div className={styles.novatarStubCard__background} />
			<BracketIcon className={styles.novatarStubCard__bracketRight} />
		</div>
	);
};
