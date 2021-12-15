import React, { useState } from 'react';
import cx from 'classnames';

import style from 'components/common/FullLikeButton/FullLikeButton.module.scss';
import { HeartIconEmpty, HeartIconFilled } from 'components/common/icons/HeartIcon';

interface IFullLikeButtonProps {
	isLiked: boolean;
	likes: string;
	onLike: () => void;
}

export const FullLikeButton: React.FC<IFullLikeButtonProps> = (props) => {
	const [isLikeClicked, setIsLikeClicked] = useState(false);
	const { isLiked, likes, onLike } = props;

	const likeHandler = (e: React.MouseEvent<HTMLDivElement>) => {
		setIsLikeClicked(true);
		if (!onLike) return;
		e.preventDefault();
		onLike();
		setTimeout(() => setIsLikeClicked(false), 1000);
	};

	return (
		<div
			onClick={likeHandler}
			id={'like-button-wrap'}
			className={cx({
				[style.fullLikeButtonWrapper]: true,
				[style.isLiked]: isLiked,
				[style.likeCliked]: isLikeClicked,
			})}
		>
			<HeartIconFilled
				className={cx({
					[style.heartFilled]: !isLiked,
				})}
			/>
			<HeartIconEmpty className={cx({ [style.heartEmpty]: isLiked })} />
			<div>{likes}</div>
		</div>
	);
};
