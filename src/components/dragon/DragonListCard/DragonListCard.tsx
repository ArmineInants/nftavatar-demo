import React from 'react';
import cx from 'classnames';

import style from 'components/dragon/DragonListCard/DragonListCard.module.scss';
import { observer } from 'mobx-react-lite';
import { EDragonParent, EDragonSmartListTheme } from 'enum/dragonList';
import { EDragonType, IDragonOwner } from 'interfaces/Dragon';
import { getAvatarIconImageUrl, getEntityUrl } from 'utils/url';
import { EEntityType } from 'enum/entity';
import { isUndefined } from 'lodash';
import { LikeButton } from 'components/common/LikeButton/LikeButton';
import { MaleIcon } from 'components/common/icons/MaleIcon';
import { FemaleIcon } from 'components/common/icons/FemaleIcon';
import { capitalizeFirstLetter } from 'utils/capitalize';
import { EDragonItemListState, EDragonStatus } from 'enum/DragonStatus';
import { DragonTypeBadge } from 'components/dragon/DragonTypeBadge/DragonTypeBadge';
import { controller } from 'controllers/RootController';
import { Link } from 'react-router-dom';
import { valueToPrecision } from 'utils/currency';
import DragonEgg from 'static/images/Dragon/DragonEgg.svg';
import { langService } from 'services/LangService';
import { getDragonImage } from 'utils/getDragonImage';
import { getParentLabel } from 'utils/getParentLabel';
import { abbreviateNumber } from 'utils/numbers';
import { TrophyIcon } from 'components/common/icons/TrophyIcon';
import { Pending } from 'components/common/Pending/Pending';
import { Dragon } from 'models/dragon/Dragon';

export interface IDragonCardPropsBase {
	theme: EDragonSmartListTheme;
	dragon: Partial<Dragon>;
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
	dragon: IDragonCardPropsBase['dragon'];
	onActionClick: IDragonCardPropsBase['onActionClick'];
	onActionHover: IDragonCardPropsBase['onActionClick'];
	isSelling: boolean;
	isSiring: boolean;
	isInArena: boolean;
	isLockedByTransaction: boolean;
	isOwn: boolean;
	isFightSelect?: boolean;
	actionBadgeClassName?: string;
}

const ActionBadge: React.FC<IActionBadgeProps> = observer(
	({
		dragon,
		onActionClick,
		onActionHover,
		isSelling,
		isSiring,
		isInArena,
		isLockedByTransaction,
		isOwn,
		isFightSelect,
		actionBadgeClassName,
	}) => {
		if (
			(!isSelling && !isSiring && !isInArena && !isLockedByTransaction && !isFightSelect) ||
			!dragon.price
		) {
			return null;
		}

		const actionClickHandler = (e: React.MouseEvent<any>) => {
			if (!onActionClick || isOwn) return;
			e.preventDefault();
			e.stopPropagation();
			onActionClick(dragon.id || '', dragon.status || EDragonStatus.None);
		};

		const actionHoverHandler = (e: React.MouseEvent<any>) => {
			if (!onActionHover) return;
			onActionHover(dragon.id || '', dragon.status || EDragonStatus.None);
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
						[style.sire]: isSiring,
						[style.arena]: isInArena || isFightSelect,
						[style.isOwn]: isOwn,
					},
					actionBadgeClassName
				)}
			>
				<span className={style.ethPrice}>
					{!isInArena && !isFightSelect && (
						<span
							className={cx({
								[style.priceIcon]: true,
								[style[(dragon as any).transactionState]]: true,
							})}
						/>
					)}
					{isInArena
						? langService.getTranslationByPath('common', 'makeOffer')
						: isFightSelect
						? langService.getTranslationByPath('common', 'select')
						: `${valueToPrecision(dragon.price, 3)} ETH`}
				</span>
				{!isInArena && !isFightSelect && (
					<span className={style.dollarPrice}>
						${valueToPrecision(controller.convertEthToDollars(dragon.price), 2)}
					</span>
				)}
			</div>
		);
	}
);

export const DragonListCard: React.FC<IDragonCardPropsBase> = observer(
	({
		theme,
		dragon,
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

		const isOwn = walletId?.toLowerCase() === dragon.owner?.id?.toLowerCase();

		const link = getEntityUrl(EEntityType.DRAGON, dragon.id || '');

		const clickHandler = (e: React.MouseEvent<HTMLAnchorElement>) => {
			if (!onClick) return;
			e.preventDefault();
			e.stopPropagation();
			onClick(dragon.id || '');
		};

		const isEgg = dragon.status === EDragonStatus.Egg;
		const isLockedByTransaction = !!dragon.isLockedByTransaction;
		const isSiring = dragon.status === EDragonStatus.Siring && !parentType && !isFightSelect;
		const isSelling = dragon.status === EDragonStatus.Selling && !parentType && !isFightSelect;
		const isInArena = dragon.status === EDragonStatus.InArena && !parentType && !isFightSelect;

		return (
			<Link
				className={cx(
					style.dragonCardWrapper,
					style[theme],
					style[dragon.type || EDragonType.Common],
					isEgg && style[`dragonCardWrapper--egg`]
				)}
				to={link}
				onClick={clickHandler}
				style={{
					backgroundImage: `url(${isEgg ? DragonEgg : getDragonImage(dragon.id || '')})`,
				}}
			>
				{!isEgg && (
					<>
						<div className={style.dragonCardHeader}>
							{!isActionHidden && (
								<ActionBadge
									dragon={dragon}
									isSiring={isSiring}
									isSelling={isSelling}
									isInArena={isInArena}
									isFightSelect={isFightSelect}
									isOwn={isOwn}
									onActionClick={onActionClick}
									onActionHover={onActionHover}
									isLockedByTransaction={isLockedByTransaction}
									actionBadgeClassName={actionBadgeClassName}
								/>
							)}

							{parentType && (
								<div className={cx(style.parentSection, style[parentType])}>
									{parentType === EDragonParent.FATHER ? (
										<MaleIcon />
									) : (
										<FemaleIcon />
									)}
									<span className={style.parentSectionType}>
										{capitalizeFirstLetter(
											getParentLabel(parentType, isAlternativeType)
										)}
									</span>
								</div>
							)}
							{!isUndefined(onLike) && (
								<div className={style.dragonCardLike}>
									<LikeButton
										isLiked={Boolean(dragon.isLiked)}
										likes={dragon.likes || 0}
										onLike={() => onLike(dragon.id || '')}
									/>
								</div>
							)}
							{isShowBattleWins && (
								<div className={style.dragonCardBattleWins}>
									<TrophyIcon />

									<span className={style.dragonCardBattleWinsCount}>
										{dragon.battleWinsAmount
											? abbreviateNumber(dragon.battleWinsAmount)
											: 0}
									</span>
								</div>
							)}
							{isShowRequestsCount && dragon.requests && dragon.requests.length > 0 && (
								<div className={style.dragonCardRequests}>
									<span className={style.dragonCardRequestsCount}>
										{abbreviateNumber(dragon.requests.length)}
									</span>
								</div>
							)}
						</div>
						<div className={style.dragonCardFooter}>
							<div className={style.dragonCardInfo}>
								{isIdShown && (
									<div className={cx('body-micro-font', style.dragonCardId)}>
										#{dragon.id}
									</div>
								)}
								<div className={cx(style.dragonCardName, 'overflow-ellipsis')}>
									{dragon.name}
								</div>
								<DragonTypeBadge
									genesCount={dragon.genesCount || 15}
									type={dragon.type || EDragonType.Common}
									isShowTypeLabel={isShowTypeLabel}
								/>
							</div>
						</div>
					</>
				)}
			</Link>
		);
	}
);
