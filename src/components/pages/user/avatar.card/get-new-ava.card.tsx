import React from 'react'
import style from '../User.module.scss';
import { Button } from 'components/common/buttons/Button/Button';
import { ReactComponent as AvatarDefault } from 'static/icons/AvatarIcon.svg';
import { viewportScrollTo } from 'utils/viewport';


const GetNewAvaCard: React.FC = () => {
	return (
		<div className={style.profile__content__avatars__buttonWrapper}>
			<div className={style.border} />
			<Button
				buttonType="gold"
				to="/"
				onClick={() => viewportScrollTo('avatar-reservation')}
			>
				<AvatarDefault
					className={
						style.profile__content__avatars__buttonWrapper__icon
					}
				/>
				Buy an avatar
			</Button>
		</div>
	)
}

export {
	GetNewAvaCard
}