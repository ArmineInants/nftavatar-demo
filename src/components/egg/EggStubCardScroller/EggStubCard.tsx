import React from 'react';
import cx from 'clsx';

import styles from 'components/egg/EggStubCardScroller/EggStubCard.module.scss';

import Type1 from 'components/egg/EggStubCardScroller/eggsImages/Avatar1.png';
import Type2 from 'components/egg/EggStubCardScroller/eggsImages/Avatar2.png';
import Type3 from 'components/egg/EggStubCardScroller/eggsImages/Avatar3.png';
import Type4 from 'components/egg/EggStubCardScroller/eggsImages/Avatar1.png';
import Type5 from 'components/egg/EggStubCardScroller/eggsImages/Avatar2.png';
import Type6 from 'components/egg/EggStubCardScroller/eggsImages/Avatar3.png';
import Type7 from 'components/egg/EggStubCardScroller/eggsImages/Avatar1.png';
import Type8 from 'components/egg/EggStubCardScroller/eggsImages/Avatar2.png';
import Type9 from 'components/egg/EggStubCardScroller/eggsImages/Avatar3.png';
import Type10 from 'components/egg/EggStubCardScroller/eggsImages/Avatar1.png';
import Type11 from 'components/egg/EggStubCardScroller/eggsImages/Avatar2.png';
import Type12 from 'components/egg/EggStubCardScroller/eggsImages/Avatar3.png';

const imageUrls = {
	1: Type9,
	2: Type12,
	3: Type1,
	4: Type2,
	5: Type3,
	6: Type4,
	7: Type5,
	8: Type6,
	9: Type7,
	10: Type8,
	11: Type10,
	12: Type11,
};

interface EggStubCardProps {
	skin: number;
}

const getSkinImage = (skin: number): string => {
	// TODO: Разобраться с типизацией
	return (imageUrls as any)[skin] as string;
};

export const EggStubCard: React.FC<EggStubCardProps> = ({ skin }) => {
	return (
		<div
			className={cx(
				styles.card
			)}
		>
			<img src={getSkinImage(skin)} alt="novatar" />
		</div>
	);
};
