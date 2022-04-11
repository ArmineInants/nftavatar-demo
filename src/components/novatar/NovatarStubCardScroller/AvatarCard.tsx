import React from 'react';
import cx from 'classnames';
import LazyLoad from 'react-lazyload';

import styles from 'components/novatar/NovatarStubCardScroller/AvatarCard.module.scss';

import Image from 'components/common/Image';
import Child1 from 'components/novatar/NovatarStubCardScroller/novatarsImages/child1.png';
import Child2 from 'components/novatar/NovatarStubCardScroller/novatarsImages/child2.png';
import Child3 from 'components/novatar/NovatarStubCardScroller/novatarsImages/child3.png';
import Child4 from 'components/novatar/NovatarStubCardScroller/novatarsImages/child4.png';
import Child5 from 'components/novatar/NovatarStubCardScroller/novatarsImages/child5.png';
import Child6 from 'components/novatar/NovatarStubCardScroller/novatarsImages/child6.png';
import Child7 from 'components/novatar/NovatarStubCardScroller/novatarsImages/child7.png';
import Child8 from 'components/novatar/NovatarStubCardScroller/novatarsImages/child8.png';
// import Child9 from 'components/novatar/NovatarStubCardScroller/novatarsImages/child9.png';
import Child10 from 'components/novatar/NovatarStubCardScroller/novatarsImages/child10.png';
import Child11 from 'components/novatar/NovatarStubCardScroller/novatarsImages/child11.png';
import Child12 from 'components/novatar/NovatarStubCardScroller/novatarsImages/child12.png';
import Child13 from 'components/novatar/NovatarStubCardScroller/novatarsImages/child13.png';
import Child14 from 'components/novatar/NovatarStubCardScroller/novatarsImages/child14.png';
import Child15 from 'components/novatar/NovatarStubCardScroller/novatarsImages/child15.png';
import Child16 from 'components/novatar/NovatarStubCardScroller/novatarsImages/child16.png';
import Child17 from 'components/novatar/NovatarStubCardScroller/novatarsImages/child17.png';

import Adult1 from 'components/novatar/NovatarStubCardScroller/novatarsImages/adult1.png';
import Adult2 from 'components/novatar/NovatarStubCardScroller/novatarsImages/adult2.png';
import Adult3 from 'components/novatar/NovatarStubCardScroller/novatarsImages/adult3.png';
import Adult4 from 'components/novatar/NovatarStubCardScroller/novatarsImages/adult4.png';
import Adult5 from 'components/novatar/NovatarStubCardScroller/novatarsImages/adult5.png';
import Adult6 from 'components/novatar/NovatarStubCardScroller/novatarsImages/adult6.png';
import Adult7 from 'components/novatar/NovatarStubCardScroller/novatarsImages/adult7.png';
import Adult8 from 'components/novatar/NovatarStubCardScroller/novatarsImages/adult8.png';
import Adult9 from 'components/novatar/NovatarStubCardScroller/novatarsImages/adult9.png';
// import Adult10 from 'components/novatar/NovatarStubCardScroller/novatarsImages/adult10.png';
import Adult11 from 'components/novatar/NovatarStubCardScroller/novatarsImages/adult11.png';
import Adult12 from 'components/novatar/NovatarStubCardScroller/novatarsImages/adult12.png';
import Adult13 from 'components/novatar/NovatarStubCardScroller/novatarsImages/adult13.png';
import Adult14 from 'components/novatar/NovatarStubCardScroller/novatarsImages/adult14.png';
import Adult15 from 'components/novatar/NovatarStubCardScroller/novatarsImages/adult15.png';
import Adult16 from 'components/novatar/NovatarStubCardScroller/novatarsImages/adult16.png';
import Adult17 from 'components/novatar/NovatarStubCardScroller/novatarsImages/adult17.png';
import { controller } from 'controllers/RootController';

const childrenUrls = {
	1: Child17,
	2: Child1,
	3: Child2,
	4: Child3,
	5: Child4,
	6: Child5,
	7: Child6,
	8: Child7,
	9: Child8,
	// 10: Child9,
	10: Child10,
	11: Child11,
	12: Child12,
	13: Child13,
	14: Child14,
	15: Child15,
	16: Child16,
};

const imageUrls = {
	1: Adult1,
	2: Adult2,
	3: Adult3,
	4: Adult4,
	5: Adult5,
	6: Adult6,
	7: Adult7,
	8: Adult8,
	9: Adult9,
	// 10: Adult10,
	10: Adult11,
	11: Adult12,
	12: Adult13,
	13: Adult14,
	14: Adult15,
	15: Adult16,
	16: Adult17,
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

// TODO: LazyLoad по горизонту не работает. Попробовать поиграться с пропом scrollContainer.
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
			<LazyLoad once offset={500}>
				<Image
					alt="novatar"
					className={styles.avatarCard__image}
					desktop={getSkinImage(skin, children)}
					loading="eager"
					withShimmer
				/>
			</LazyLoad>
		</div>
	);
};
