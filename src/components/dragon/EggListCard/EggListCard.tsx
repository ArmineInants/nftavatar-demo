import React from 'react';
import cx from 'classnames';

import style from 'components/dragon/DragonListCard/DragonListCard.module.scss';
import { observer } from 'mobx-react-lite';
import { EDragonParent, EDragonSmartListTheme } from 'enum/dragonList';
import { EDragonType, IDragonOwner } from 'interfaces/Dragon';
import { getAvatarIconImageUrl, getEntityUrl } from 'utils/url';
import { EEntityType } from 'enum/entity';
import { EDragonItemListState, EDragonStatus } from 'enum/DragonStatus';
import { controller } from 'controllers/RootController';
import { Link } from 'react-router-dom';
import { valueToPrecision } from 'utils/currency';
import { Pending } from 'components/common/Pending/Pending';
import { Egg } from 'models/egg/Egg';
import { EggTypeBadge } from 'components/egg/EggTypeBadge/EggTypeBadge';

export interface IDragonCardPropsBase {
	theme: EDragonSmartListTheme;
	egg: Egg;
	processState?: EDragonItemListState;
	onClick?: (dragonId: string) => void;
	owner?: IDragonOwner;
	onLike?: (dragonId: string) => void;
	parentType?: EDragonParent;
	isAlternativeType?: boolean;
	onActionClick?: (dragonId: string, dragonStatus: EDragonStatus) => any;
	onActionHover?: (dragonId: string, dragonStatus: EDragonStatus) => any;
	isIdShown?: boolean;
	isActionHidden?: boolean;
	isFightSelect?: boolean;
	isShowTypeLabel?: boolean;
	isShowBattleWins?: boolean;
	isShowRequestsCount?: boolean;
	actionBadgeClassName?: string;
}

export const DragonOwner: React.FC<{ owner: IDragonOwner }> = ({ owner }) => {
	const link = getEntityUrl(EEntityType.USER, owner.id);
	const clickHandler = (e: React.MouseEvent<HTMLDivElement>) => {
		e.preventDefault();
		// TODO: Вынести логику в контроллер?
		window.open(link, '_blank');
	};
	return (
		<div className={style.dragonCardOwner} onClick={clickHandler}>
			<img src={getAvatarIconImageUrl(owner.avatarId)} />
			{owner.nickname}
		</div>
	);
};

interface IActionBadgeProps {
	egg: IDragonCardPropsBase['egg'];
	onActionClick: IDragonCardPropsBase['onActionClick'];
	onActionHover: IDragonCardPropsBase['onActionClick'];
	isSelling: boolean;
	isLockedByTransaction: boolean;
	isOwn: boolean;
	isFightSelect?: boolean;
	actionBadgeClassName?: string;
}

const ActionBadge: React.FC<IActionBadgeProps> = observer(
	({
		egg,
		onActionClick,
		onActionHover,
		isSelling,
		isLockedByTransaction,
		isOwn,
		isFightSelect,
		actionBadgeClassName,
	}) => {
		if ((!isSelling && !isLockedByTransaction && !isFightSelect) || !egg.price) {
			return null;
		}

		const actionClickHandler = (e: React.MouseEvent<any>) => {
			if (!onActionClick || isOwn) return;
			e.preventDefault();
			e.stopPropagation();
			onActionClick(egg.id || '', egg.status || EDragonStatus.None);
		};

		const actionHoverHandler = (e: React.MouseEvent<any>) => {
			if (!onActionHover) return;
			onActionHover(egg.id || '', egg.status || EDragonStatus.None);
		};

		if (isLockedByTransaction) {
			return (
				<div className={style.lockedBadge}>
					<Pending />
				</div>
			);
		}

		return (
			<div
				onClick={actionClickHandler}
				onMouseEnter={actionHoverHandler}
				className={cx(
					{
						[style.priceSection]: true,
						[style.buy]: isSelling,
						[style.isOwn]: isOwn,
					},
					actionBadgeClassName
				)}
			>
				<span className={style.ethPrice}>
					<span
						className={cx({
							[style.priceIcon]: true,
							[style[(egg as any).transactionState]]: true,
						})}
					/>
					{`${valueToPrecision(egg.price, 3)} ETH`}
				</span>
				<span className={style.dollarPrice}>
					${valueToPrecision(controller.convertEthToDollars(egg.price), 2)}
				</span>
			</div>
		);
	}
);

export const EggListCard: React.FC<IDragonCardPropsBase> = observer(
	({
		theme,
		egg,
		onClick,
		onActionClick,
		onActionHover,
		onLike,
		parentType,
		isAlternativeType,
		isIdShown,
		isActionHidden,
		isFightSelect,
		isShowTypeLabel,
		isShowBattleWins,
		isShowRequestsCount,
		actionBadgeClassName,
	}) => {
		const { walletId } = controller.currentUser;

		const isOwn = walletId?.toLowerCase() === egg.owner?.id?.toLowerCase();

		const link = getEntityUrl(EEntityType.EGG, egg.id || '');

		const clickHandler = (e: React.MouseEvent<HTMLAnchorElement>) => {
			if (!onClick) return;
			e.preventDefault();
			e.stopPropagation();
			onClick(egg.id || '');
		};

		const isLockedByTransaction = !!egg.isLocked;
		const isSelling = egg.status === EDragonStatus.Selling && !parentType && !isFightSelect;

		return (
			<Link
				className={cx(
					style.dragonCardWrapper,
					style[theme],
					style[egg.type || EDragonType.Common]
				)}
				to={link}
				onClick={clickHandler}
				style={{
					backgroundImage: `url(${egg.image})`,
				}}
			>
				<div className={style.dragonCardHeader}>
					{!isActionHidden && (
						<ActionBadge
							egg={egg}
							isSelling={isSelling}
							isOwn={isOwn}
							onActionClick={onActionClick}
							onActionHover={onActionHover}
							isLockedByTransaction={isLockedByTransaction}
							actionBadgeClassName={actionBadgeClassName}
						/>
					)}
				</div>
				<div className={style.dragonCardFooter}>
					<div className={style.dragonCardInfo}>
						{isIdShown && (
							<div className={cx('body-micro-font', style.dragonCardId)}>
								#{egg.id}
							</div>
						)}
						<EggTypeBadge type={egg.type} />
					</div>
				</div>
			</Link>
		);
	}
);
