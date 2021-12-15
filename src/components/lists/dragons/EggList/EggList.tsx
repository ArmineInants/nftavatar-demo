import React from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';

import { EDragonSmartListTheme } from 'enum/dragonList';
import { EDragonStatus } from 'enum/DragonStatus';

import style from 'components/lists/dragons/DragonList/DragonList.module.scss';

import { Egg } from 'models/egg/Egg';
import { EggListCard } from 'components/dragon/EggListCard/EggListCard';

interface IDragonListProps {
	theme: EDragonSmartListTheme;
	items: Egg[];
	onEggClick?: (dragonId: string) => void;
	onDragonActionClick?: (dragonId: string, dragonStatus: EDragonStatus) => void;
	onDragonActionHover?: (dragonId: string, dragonStatus: EDragonStatus) => void;
	listWrapperClass?: string;
	listItemClass?: string;
	isFightDragonSelect?: boolean;
	isShowDragonTypeLabel?: boolean;
	isShowDragonBattleWins?: boolean;
	isShowDragonRequestsCount?: boolean;
	isIdShown?: boolean;
	dragonActionBadgeClassName?: string;
}

export const EggList: React.FC<IDragonListProps> = observer(
	({
		theme,
		items,
		onEggClick,
		onDragonActionClick,
		onDragonActionHover,
		listWrapperClass,
		children,
		dragonActionBadgeClassName,
		isFightDragonSelect,
		isShowDragonTypeLabel,
		isShowDragonBattleWins,
		isShowDragonRequestsCount,
		isIdShown = true,
	}) => {
		return (
			<div className={cx(style.dragonListWrapper, listWrapperClass, style[theme])}>
				{!!children && <div className={style.listItem}>{children}</div>}
				{items.map((egg) => {
					return (
						<div className={cx(style.listItem)} key={egg.id}>
							<div className={cx(style.listItemInner)}>
								<EggListCard
									isIdShown={isIdShown}
									theme={theme}
									egg={egg}
									onClick={onEggClick}
									onActionClick={onDragonActionClick}
									onActionHover={onDragonActionHover}
									isShowTypeLabel={isShowDragonTypeLabel}
									actionBadgeClassName={dragonActionBadgeClassName}
								/>
							</div>
						</div>
					);
				})}
			</div>
		);
	}
);
