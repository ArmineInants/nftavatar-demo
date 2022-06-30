import React from 'react';
import cn from 'classnames';

import styles from './NewBadge.module.scss';

interface INewBadge {
	className?: string;
}

const NewBadge: React.FC<INewBadge> = ({
 className,
}) => (
	<div className={cn(styles.newBadge, className)}>
		New
	</div>
)

export default NewBadge;
