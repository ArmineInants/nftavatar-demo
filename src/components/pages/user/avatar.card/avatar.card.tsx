import React from 'react'
import { observer } from 'mobx-react-lite';
import style from './avatar.card.module.scss';
import reservedAvatarImg from 'static/images/novatarChild.png';
import { Button } from 'components/common/buttons/Button/Button';
import { AvatarModel } from 'models/avatar.model';


interface Props {
	avatar: AvatarModel
}

const AvatarCard: React.FC<Props> = observer(({ avatar }) => {
	return (
		<div className={style.avatars__avatar}>
			<div className={style.border} />
			<img src={reservedAvatarImg} alt={'Novatar child'} />
			<div className={style.mintSoon}>
				<Button
					accent
					buttonType="default"
					disabled
					size="small"
				>
					Mint is soon
				</Button>
			</div>
		</div>
	)
})

export {
	AvatarCard
}