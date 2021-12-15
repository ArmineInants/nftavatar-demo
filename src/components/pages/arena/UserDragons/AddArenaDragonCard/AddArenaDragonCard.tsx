import React from 'react';

import { PlusIcon } from 'components/common/icons/PlusIcon';
import styles from 'components/pages/arena/UserDragons/AddArenaDragonCard/AddArenaDragonCard.module.scss';

interface AddArenaDragonCardProps {
	onAddClick?: () => void;
}

export const AddArenaDragonCard: React.FC<AddArenaDragonCardProps> = ({ onAddClick }) => {
	return (
		<button className={styles.arenaDragonCard} onClick={onAddClick}>
			<PlusIcon width={32} height={32} />
		</button>
	);
};
