import React from 'react';

import style from 'components/pages/dragon/LikeShare/LikeShare.module.scss';

import { EEntityType } from 'enum/entity';

import { ShareIcon } from 'components/common/icons/ShareIcon';
import { FullLikeButton } from 'components/common/FullLikeButton/FullLikeButton';

import { Dragon as DragonModel } from 'models/dragon/Dragon';

import { ShareController } from 'controllers/util/ShareController';

import { abbreviateNumber } from 'utils/numbers';

type ILikeShareProps = Pick<DragonModel, 'id' | 'setLike' | 'isLiked' | 'likes'> &
	Pick<ShareController, 'openShare'>;

export const LikeShare: React.FC<ILikeShareProps> = (props) => {
	const { id, likes, isLiked, setLike, openShare } = props;
	return (
		<div className={style.likeShare}>
			<FullLikeButton
				isLiked={isLiked || false}
				likes={likes ? abbreviateNumber(likes) : '0'}
				onLike={() => setLike()}
			/>
			<button className={style.shareButton} onClick={() => openShare(EEntityType.DRAGON, id)}>
				<ShareIcon />
			</button>
		</div>
	);
};
