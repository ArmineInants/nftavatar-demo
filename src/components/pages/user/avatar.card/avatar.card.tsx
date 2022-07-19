import React from 'react'
import { observer } from 'mobx-react-lite';
import style from './avatar.card.module.scss';
import reservedAvatarImg from 'static/images/novatarChild.png';
import { Button } from 'components/common/buttons/Button/Button';
import { AvatarModel } from 'models/avatar.model';
import { controller } from 'controllers/RootController';


interface Props {
	avatar: AvatarModel
}

const AvatarCard: React.FC<Props> = observer(({ avatar }) => {
	const { isPublicsaleDateNotExpired } = controller.home;
	return (
		<div className={style.avatars__avatar}>
			<div className={style.border} />
			<img src={reservedAvatarImg} alt={'Novatar child'} />
			<div className={style.actionBtn}>
				{!avatar.canClaim &&
					<Button
						accent
						buttonType="default"
						disabled
						size="small"
					>
						Mint is soon
					</Button>
				}
				{!!avatar.canClaim && !avatar.mintedAt &&
					<Button
						accent
						buttonType="default"
						isLoading={avatar.chainOperationInProgress}
						size="small"
						onClick={() => avatar.claim()}
					>
						Mint
					</Button>
				}
				{!!avatar.mintedAt && !isPublicsaleDateNotExpired &&
					<Button
						accent
						buttonType="default"
						isLoading={avatar.chainOperationInProgress}
						disabled={!avatar.canGrowUp}
						size="small"
						onClick={() => avatar.growUp()}
					>
						make an adult
					</Button>
				}
			</div>
		</div>
	)
})

export {
	AvatarCard
}