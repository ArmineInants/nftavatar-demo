import React from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';

import { EDragonSmartListTheme } from 'enum/dragonList';
import { EDragonStatus } from 'enum/DragonStatus';

import style from 'components/lists/dragons/DragonList/DragonList.module.scss';

import { DragonListCard } from 'components/dragon/DragonListCard/DragonListCard';

import { Button, ButtonProps } from 'components/common/buttons/Button/Button';

import { Dragon } from 'models/dragon/Dragon';

export type IAdditionalAction = {
	props: ButtonProps;
	callback: (dragonId: string) => void;
};

interface IDragonListProps {
	theme: EDragonSmartListTheme;
	items: Dragon[];
	onDragonClick?: (dragonId: string) => void;
	onDragonLike?: (dragonId: string) => void;
	onDragonActionClick?: (dragonId: string, dragonStatus: EDragonStatus) => void;
	onDragonActionHover?: (dragonId: string, dragonStatus: EDragonStatus) => void;
	listWrapperClass?: string;
	listItemClass?: string;
	additionalActions?: IAdditionalAction[];
	isFightDragonSelect?: boolean;
	isShowDragonTypeLabel?: boolean;
	isShowDragonBattleWins?: boolean;
	isShowDragonRequestsCount?: boolean;
	isIdShown?: boolean;
	dragonActionBadgeClassName?: string;
}

export const DragonList: React.FC<IDragonListProps> = observer(
	({
		theme,
		items,
		onDragonClick,
		onDragonActionClick,
		onDragonActionHover,
		onDragonLike,
		listWrapperClass,
		listItemClass,
		additionalActions,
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
				{items.map((dragon) => {
					return (
						<div className={cx(style.listItem, listItemClass)} key={dragon.id}>
							<div
								className={cx(style.listItemInner, {
									[style[`listItemInner--with-additional-action`]]:
										!!additionalActions?.length,
								})}
							>
								<DragonListCard
									isIdShown={isIdShown}
									theme={theme}
									dragon={dragon}
									onClick={onDragonClick}
									onLike={onDragonLike}
									onActionClick={onDragonActionClick}
									onActionHover={onDragonActionHover}
									isFightSelect={isFightDragonSelect}
									isShowTypeLabel={isShowDragonTypeLabel}
									isShowBattleWins={isShowDragonBattleWins}
									isShowRequestsCount={isShowDragonRequestsCount}
									actionBadgeClassName={dragonActionBadgeClassName}
								/>

								{additionalActions?.map((action) => (
									<Button
										{...action.props}
										onClick={() => action.callback(dragon.id)}
									/>
								))}
							</div>
						</div>
					);
				})}
			</div>
		);
	}
);
