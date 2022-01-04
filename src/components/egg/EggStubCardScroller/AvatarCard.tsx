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
import Type21 from 'components/egg/EggStubCardScroller/eggsImages/Avatar21.png';
import Type22 from 'components/egg/EggStubCardScroller/eggsImages/Avatar22.png';
import Type23 from 'components/egg/EggStubCardScroller/eggsImages/Avatar23.png';
import Type24 from 'components/egg/EggStubCardScroller/eggsImages/Avatar24.png';
import { controller } from 'controllers/RootController';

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
// import { ReactComponent as Border } from './eggsImages/Border-white.svg';

const childrenUrls = {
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

const imageUrls = {
	1: Type13,
	2: Type14,
	3: Type15,
	4: Type16,
	5: Type17,
	6: Type18,
	7: Type19,
	8: Type20,
	9: Type21,
	10: Type22,
	11: Type23,
	12: Type24,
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
	id: number;
}

const getSkinImage = (skin: number, children: boolean): string => {
	// TODO: Разобраться с типизацией
	if (children) {
		return (childrenUrls as any)[skin] as string;
	}
	return (imageUrls as any)[skin] as string;
};

const onClickImage = (isChildren: boolean, id: number) => {
	const { openGalleryModal, setImagesList, setCurrentImage } = controller.home.gallery;
	if (isChildren) {
		setImagesList(childrenUrls);
	} else {
		setImagesList(imageUrls);
	}
	setCurrentImage(id);
	openGalleryModal();
};

// const getSkinBackground = (skin: number): string => {
// 	// TODO: Разобраться с типизацией
// 	return (backgrooundUrls as any)[skin] as string;
// };

export const AvatarCard: React.FC<AvatarCardProps> = ({
	skin,
	className,
	children = false,
	id = 1,
}) => {
	return (
		<div
			className={cx(styles.avatarCard, className)}
			onClick={() => onClickImage(children, id)}
		>
			{/* <BracketIcon className={styles.avatarCard__bracketLeft} /> */}
			{/* <img src={getSkinBackground(skin)} alt="background" className={styles.avatarCard__background} /> */}
			<img
				src={getSkinImage(skin, children)}
				alt="novatar"
				className={styles.avatarCard__image}
			/>
			{/* <div className={styles.avatarCard__border} >
				<Border className={styles.avatarCard__border} />
				<div className={styles.triangle1}></div>
				<div className={styles.triangle2}></div>
				<div className={styles.triangle3}></div>
				<div className={styles.triangle4}></div>
			</div> */}
			{/* <Border className={styles.avatarCard__border} /> */}
			{/* <div className={styles.avatarCard__border} /> */}
			{/* <BracketIcon className={styles.avatarCard__bracketRight} /> */}
		</div>
	);
};
