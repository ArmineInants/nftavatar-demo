import React from 'react';
import cx from 'classnames';

import styles from 'components/novatar/NovatarStubCardScroller/AvatarCard.module.scss';

import Type1 from 'components/novatar/NovatarStubCardScroller/novatarsImages/Avatar1.png';
import Type2 from 'components/novatar/NovatarStubCardScroller/novatarsImages/Avatar2.png';
import Type3 from 'components/novatar/NovatarStubCardScroller/novatarsImages/Avatar3.png';
import Type4 from 'components/novatar/NovatarStubCardScroller/novatarsImages/Avatar4.png';
import Type5 from 'components/novatar/NovatarStubCardScroller/novatarsImages/Avatar5.png';
import Type6 from 'components/novatar/NovatarStubCardScroller/novatarsImages/Avatar6.png';
import Type7 from 'components/novatar/NovatarStubCardScroller/novatarsImages/Avatar7.png';
import Type8 from 'components/novatar/NovatarStubCardScroller/novatarsImages/Avatar8.png';
import Type9 from 'components/novatar/NovatarStubCardScroller/novatarsImages/Avatar9.png';
import Type10 from 'components/novatar/NovatarStubCardScroller/novatarsImages/Avatar10.png';
import Type11 from 'components/novatar/NovatarStubCardScroller/novatarsImages/Avatar11.png';
import Type12 from 'components/novatar/NovatarStubCardScroller/novatarsImages/Avatar12.png';
import Type13 from 'components/novatar/NovatarStubCardScroller/novatarsImages/Avatar13.png';
import Type14 from 'components/novatar/NovatarStubCardScroller/novatarsImages/Avatar14.png';
import Type15 from 'components/novatar/NovatarStubCardScroller/novatarsImages/Avatar15.png';
import Type16 from 'components/novatar/NovatarStubCardScroller/novatarsImages/Avatar16.png';
import Type17 from 'components/novatar/NovatarStubCardScroller/novatarsImages/Avatar17.png';
import Type18 from 'components/novatar/NovatarStubCardScroller/novatarsImages/Avatar18.png';
import Type19 from 'components/novatar/NovatarStubCardScroller/novatarsImages/Avatar19.png';
import Type20 from 'components/novatar/NovatarStubCardScroller/novatarsImages/Avatar20.png';
import Type21 from 'components/novatar/NovatarStubCardScroller/novatarsImages/Avatar21.png';
import Type22 from 'components/novatar/NovatarStubCardScroller/novatarsImages/Avatar22.png';
import Type23 from 'components/novatar/NovatarStubCardScroller/novatarsImages/Avatar23.png';
import Type24 from 'components/novatar/NovatarStubCardScroller/novatarsImages/Avatar24.png';
import { controller } from 'controllers/RootController';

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
			<img
				src={getSkinImage(skin, children)}
				alt="novatar"
				className={styles.avatarCard__image}
			/>
		</div>
	);
};
