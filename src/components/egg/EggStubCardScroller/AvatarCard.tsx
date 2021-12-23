import React from 'react';
import cx from 'classnames';

import styles from 'components/egg/EggStubCardScroller/AvatarCard.module.scss';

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
import Type13 from 'components/egg/EggStubCardScroller/eggsImages/Avatar13.png';
import Type14 from 'components/egg/EggStubCardScroller/eggsImages/Avatar14.png';
import Type15 from 'components/egg/EggStubCardScroller/eggsImages/Avatar15.png';
import Type16 from 'components/egg/EggStubCardScroller/eggsImages/Avatar16.png';
import Type17 from 'components/egg/EggStubCardScroller/eggsImages/Avatar17.png';
import Type18 from 'components/egg/EggStubCardScroller/eggsImages/Avatar18.png';
import Type19 from 'components/egg/EggStubCardScroller/eggsImages/Avatar19.png';
import Type20 from 'components/egg/EggStubCardScroller/eggsImages/Avatar20.png';

// import Background1 from 'components/egg/EggStubCardScroller/eggsImages/Type=1.png';
// import Background2 from 'components/egg/EggStubCardScroller/eggsImages/Type=2.png';
// import Background3 from 'components/egg/EggStubCardScroller/eggsImages/Type=3.png';
// import Background4 from 'components/egg/EggStubCardScroller/eggsImages/Type=4.png';
// import Background5 from 'components/egg/EggStubCardScroller/eggsImages/Type=5.png';
// import Background6 from 'components/egg/EggStubCardScroller/eggsImages/Type=6.png';
// import Background7 from 'components/egg/EggStubCardScroller/eggsImages/Type=7.png';
// import Background8 from 'components/egg/EggStubCardScroller/eggsImages/Type=8.png';
// import Background9 from 'components/egg/EggStubCardScroller/eggsImages/Type=9.png';
// import Background10 from 'components/egg/EggStubCardScroller/eggsImages/Type=10.png';
// import Background11 from 'components/egg/EggStubCardScroller/eggsImages/Type=11.png';
// import Background12 from 'components/egg/EggStubCardScroller/eggsImages/Type=12.png';
// import { ReactComponent as Border } from 'static/icons/Border.svg';
import { ReactComponent as Border } from './eggsImages/Border-white.svg';

const childrenUrls = {
	1: Type16,
	2: Type18,
	3: Type15,
	4: Type10,
	5: Type13,
	6: Type14,
	7: Type17,
	8: Type1,
	9: Type7,
	10: Type4,
};

const imageUrls = {
	1: Type19,
	2: Type20,
	3: Type6,
	4: Type5,
	5: Type9,
	6: Type8,
	7: Type12,
	8: Type11,
	9: Type3,
	10: Type2,
};

// const backgrooundUrls = {
// 	1: Background11,
// 	2: Background2,
// 	3: Background5,
// 	4: Background4,
// 	5: Background3,
// 	6: Background6,
// 	7: Background7,
// 	8: Background8,
// 	9: Background9,
// 	10: Background10,
// 	11: Background1,
// 	12: Background12,
// };

interface AvatarCardProps {
	skin: number;
	className?: string;
	children?: boolean;
}

const getSkinImage = (skin: number, children: boolean): string => {
	// TODO: Разобраться с типизацией
	if (children) {
		return (childrenUrls as any)[skin] as string;
	}
	return (imageUrls as any)[skin] as string;
};

// const getSkinBackground = (skin: number): string => {
// 	// TODO: Разобраться с типизацией
// 	return (backgrooundUrls as any)[skin] as string;
// };

export const AvatarCard: React.FC<AvatarCardProps> = ({ skin, className, children = false }) => {
	return (
		<div
			className={cx(styles.avatarCard, className)}
		>
			{/* <BracketIcon className={styles.avatarCard__bracketLeft} /> */}
			{/* <img src={getSkinBackground(skin)} alt="background" className={styles.avatarCard__background} /> */}
			<img src={getSkinImage(skin, children)} alt="novatar" className={styles.avatarCard__image} />
			{/* <div className={styles.avatarCard__border} >
				<Border className={styles.avatarCard__border} />
				<div className={styles.triangle1}></div>
				<div className={styles.triangle2}></div>
				<div className={styles.triangle3}></div>
				<div className={styles.triangle4}></div>
			</div> */}
			<Border className={styles.avatarCard__border} />
			{/* <div className={styles.avatarCard__border} /> */}
			{/* <BracketIcon className={styles.avatarCard__bracketRight} /> */}
		</div>
	);
};
