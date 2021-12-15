import React from 'react';
import { EDragonType } from 'interfaces/Dragon';
import style from 'components/dragon/DragonTypeBadge/DragonTypeBadge.module.scss';
import cx from 'classnames';
import { dragonTypeLabel } from 'constants/dragon';

interface DragonTypeBadgeProps {
	isShowTypeLabel?: boolean;
	type: EDragonType;
	genesCount: number;
	card?: boolean;
}

export const DragonTypeBadge: React.FC<DragonTypeBadgeProps> = ({
	isShowTypeLabel = true,
	type,
	card,
	genesCount,
}) => {
	const typeString = type.toUpperCase();
	return (
		<div
			className={cx({
				[style.typeContainer]: true,
				[style[typeString]]: true,
				[style.card]: card,
				[style.withoutLabel]: !isShowTypeLabel,
			})}
		>
			{dragonTypeLabel[type]}
			{type !== EDragonType.Legendary && <div className={style.type}>{genesCount}</div>}
		</div>
	);
};
