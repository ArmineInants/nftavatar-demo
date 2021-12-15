import React from 'react';
import { observer } from 'mobx-react-lite';
import { map } from 'lodash';
import { Checkbox } from 'components/common/inputs/Checkbox/Checkbox';

import style from 'components/lists/dragons/DragonListHeader/DragonFilter/DragonCheckBoxFilter/DragonCheckBoxFilter.module.scss';

export interface IDragonCheckBoxFilterProps {
	items: { label: string; value: string }[];
	selected: string[];
	disabledItems?: string[];
	onSelect: (checked: any) => void;
}

export const DragonCheckBoxFilter: React.FC<IDragonCheckBoxFilterProps> = observer(
	({ items, selected, disabledItems, onSelect }) => {
		return (
			<div className={style.typeFilterContainer}>
				{map(items, ({ label, value }) => (
					<Checkbox
						key={value}
						onChange={() => onSelect(value)}
						checked={selected.includes(value)}
						disabled={disabledItems && disabledItems.includes(value)}
					>
						{label}
					</Checkbox>
				))}
			</div>
		);
	}
);
