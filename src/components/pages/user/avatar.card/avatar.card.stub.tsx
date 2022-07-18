import React from 'react'
import style from './avatar.card.module.scss';
import defaultChildImage from 'static/images/novatarChild.png';

const AvatarCardStub: React.FC = () => {
	return (
		<div className={`${style.profile__content__avatars__avatar} ${style.child} ${style.blurred}`}>
			<div className={style.border} />
			<img
				src={defaultChildImage}
				alt={'Novatar child'}
				className={style.blurred}
			/>
		</div>
	)
}

export {
	AvatarCardStub
}