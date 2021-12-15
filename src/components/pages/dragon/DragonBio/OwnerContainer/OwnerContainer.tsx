import React from 'react';
import { Link } from 'react-router-dom';

import style from 'components/pages/dragon/DragonBio/OwnerContainer/OwnerContainer.module.scss';

import { controller } from 'controllers/RootController';

import { getAvatarIconImageUrl } from 'utils/url';

import { langService } from 'services/LangService';

import { IDragonOwner } from 'interfaces/Dragon';
import { ANONYMOUS_USER_NAME } from 'constants/main';

interface IOwnerContainer {
	owner: IDragonOwner;
}

export const OwnerContainer: React.FC<IOwnerContainer> = ({ owner }) => {
	const { currentUser: user } = controller;

	const isOwner = user.walletId?.toUpperCase() === owner.id.toUpperCase();

	const component = (
		<div className={style.ownerContainer}>
			<div className={style.ownerContainer__avatarWrapper}>
				<div className={style.ownerContainer__avatarWrapper__inner}>
					<img
						className={style.ownerContainer__avatarWrapper__inner__avatar}
						src={getAvatarIconImageUrl(owner.avatarId ? owner.avatarId : 0)}
						alt={'Avatar'}
					/>
				</div>
			</div>
			<div>
				<div className="body-small-font moon-font-color">Owner</div>
				<div className="body-medium-font primary-font-color">
					{!!owner.nickname ? owner.nickname : ANONYMOUS_USER_NAME}
					{isOwner && ` (${langService.getTranslationByPath('common', 'you')})`}
				</div>
			</div>
		</div>
	);

	return <>{owner?.id ? <Link to={`/user/${owner.id}`}>{component}</Link> : component}</>;
};
