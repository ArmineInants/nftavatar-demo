import React from 'react';

import style from 'components/pages/dragonBattle/DragonBattle.module.scss';
import { controller } from 'controllers/RootController';
import { Avatar } from 'components/common/Avatar/Avatar';
import { getAvatarIconImageUrl } from 'utils/url';
import { langService } from 'services/LangService';
import { FightIcon } from 'components/common/icons/FightIcon';
import { Loader } from 'components/common/Loader/Loader';
import { Button } from 'components/common/buttons/Button/Button';
import { EDragonSmartListTheme } from 'enum/dragonList';
import { DragonListCard } from 'components/dragon/DragonListCard/DragonListCard';
import cx from 'classnames';

export const DragonBattle: React.FC = () => {
	const { opponentsDragon, myDragon, opponent } = controller.dragonsBattle;
	const { avatarId, nickname } = controller.currentUser;

	controller.dragonsBattle.selectMyDragon('12');
	controller.dragonsBattle.selectOpponentsDragon('13');

	if (!avatarId || !nickname || !myDragon || !opponentsDragon) {
		return <></>;
	}

	const UserContainer = (props: {
		avatar: number;
		name: string;
		dragonName: string | undefined;
		you: boolean;
		avatarSide: 'left' | 'right';
	}) => {
		const { avatar, name, dragonName, you, avatarSide } = props;

		return (
			<div className={style.userWrapper}>
				{avatarSide === 'right' && (
					<div className={style.userContent}>
						<div className={style.userName}>
							{name}
							{you && ` (${langService.getTranslationByPath('common', 'you')})`}
						</div>
						<div className={cx('body-medium-font', style.dragonName)}>{dragonName}</div>
					</div>
				)}
				<div>
					<Avatar
						src={getAvatarIconImageUrl(avatar || null)}
						wrapperClass={style.avatarContainer}
					/>
				</div>
				{avatarSide === 'left' && (
					<div className={style.userContent}>
						<div className={style.userName}>
							{name}
							{you && ` (${langService.getTranslationByPath('common', 'you')})`}
						</div>
						<div className={style.dragonName}>{dragonName}</div>
					</div>
				)}
			</div>
		);
	};

	return (
		<div className={style.contentWrapper}>
			<div className={style.bg} />
			<div className={style.usersContainer}>
				<div className={style.user}>
					<UserContainer
						avatar={avatarId}
						name={nickname}
						dragonName={myDragon?.name}
						you
						avatarSide={'left'}
					/>
				</div>
				<div className={style.fightIcon}>
					<FightIcon />
				</div>
				<div className={style.opponent}>
					<UserContainer
						avatar={opponent.avatarId}
						name={opponent.name}
						dragonName={opponentsDragon?.name}
						you={false}
						avatarSide={'right'}
					/>
				</div>
			</div>
			<div className={style.transactionContainer}>
				<Loader color={'white'} size={30} />
				<div className={style.transactionText}>
					{langService.getTranslationByPath('transaction', 'inProgress')}...
				</div>
				<Button>
					{langService.getTranslationByPath('transaction', 'battleInviteDetails')}
				</Button>
			</div>
			<div className={style.avatarsContainer}>
				<div className={cx(style.dragonWrapper, style[`dragonWrapper--first`])}>
					<DragonListCard
						isIdShown
						theme={EDragonSmartListTheme.MINI}
						dragon={myDragon}
						isActionHidden
					/>
				</div>

				<div className={cx(style.dragonWrapper, style[`dragonWrapper--second`])}>
					<DragonListCard
						isIdShown
						theme={EDragonSmartListTheme.MINI}
						dragon={opponentsDragon}
						isActionHidden
					/>
				</div>
			</div>
		</div>
	);
};
