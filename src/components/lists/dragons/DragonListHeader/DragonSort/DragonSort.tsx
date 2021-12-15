import React from 'react';
import { observer } from 'mobx-react-lite';
import style from 'components/lists/dragons/DragonListHeader/DragonSort/DragonSort.module.scss';
import { EDragonSort, ESortDirection } from 'interfaces/Dragon';
import { SortIcon } from 'components/common/icons/SortIcon';
import cx from 'classnames';
import { langService } from 'services/LangService';

interface IDragonSort {
	sortBy: EDragonSort[];
	onSortChange: (newSort: EDragonSort) => void;
	currentSort: EDragonSort;
	currentSortDirection?: ESortDirection;
	isShowLabelOnMobile?: boolean;
}

const getCurrentLabel = (sort: EDragonSort): string => {
	switch (sort) {
		case EDragonSort.LIKES:
			return langService.getTranslationByPath('marketplace', 'sort', 'likes');
		case EDragonSort.TYPE:
			return langService.getTranslationByPath('marketplace', 'sort', 'type');
		case EDragonSort.PRICE:
			return langService.getTranslationByPath('marketplace', 'sort', 'price');
		case EDragonSort.WON:
			return langService.getTranslationByPath('marketplace', 'sort', 'won');
		default:
			return '';
	}
};

export const DragonSort: React.FC<IDragonSort> = observer(
	({ sortBy, currentSort, onSortChange, currentSortDirection, isShowLabelOnMobile = true }) => {
		return (
			<div className={style.dragonSortWrapper}>
				<div
					className={cx(
						'moon-font-color',
						style.sortLabel,
						!isShowLabelOnMobile && 'hidden-mobile'
					)}
				>
					Sort by
				</div>
				<div className={style.dragonSortItems}>
					{sortBy.map((sort) => {
						const isActive = currentSort === sort;
						return (
							<div
								className={cx({
									[style.sorItemWrapper]: true,
									[style.active]: isActive,
								})}
								key={sort}
								onClick={() => onSortChange(sort)}
							>
								<span className={cx(isActive && 'accent-font-color')}>
									{getCurrentLabel(sort)}
								</span>
								<SortIcon
									className={cx(
										style[currentSortDirection || ESortDirection.DESC]
									)}
								/>
							</div>
						);
					})}
				</div>
			</div>
		);
	}
);
