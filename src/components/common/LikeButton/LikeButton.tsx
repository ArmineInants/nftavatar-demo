import { HeartIconEmpty, HeartIconFilled } from 'components/common/icons/HeartIcon';
import style from 'components/common/LikeButton/LikeButton.module.scss';
import { abbreviateNumber } from 'utils/numbers';
import cx from 'classnames';

interface ILikeButtonProps {
	isLiked: boolean;
	likes: number;
	onLike: () => void;
}

export const LikeButton: React.FC<ILikeButtonProps> = ({ isLiked, likes, onLike }) => {
	const likeHandler = (e: React.MouseEvent<HTMLDivElement>) => {
		if (!onLike) return;
		e.preventDefault();
		onLike();
	};
	return (
		<div
			className={cx({
				[style.likeButtonWrapper]: true,
				[style.isLiked]: isLiked,
			})}
			onClick={likeHandler}
		>
			<div className={style.heartWrapper}>
				{isLiked ? <HeartIconFilled /> : <HeartIconEmpty />}
			</div>
			<div className={style.likesCounter}>{abbreviateNumber(likes)}</div>
		</div>
	);
};
