import React from 'react'
import { observer } from 'mobx-react-lite'
import style from './user.card.module.scss'
import { Avatar } from 'components/common/Avatar/Avatar'
import { controller } from 'controllers/RootController'
import blockedUserAvatar from 'static/images/blocked-user-avatar.png'
import { getAvatarIconImageUrl } from 'utils/url'
import { langService } from 'services/LangService'
import { Button } from 'components/common/buttons/Button/Button'


export const UserCard: React.FC = observer(() => {
	const { userProfile } = controller
	const {
		avatarId,
		walletId,
		openSettingsModal,
		copyWalletToClipboard,
		isBlocked,
		isSelf,
	} = userProfile;

	return (
		<div className={style.card}>
		<Avatar
			wrapperClass={style.avatar}
			src={isBlocked ? blockedUserAvatar : getAvatarIconImageUrl(avatarId)}
			elevation
		/>
		<div className={style.card__myWallet}>MY WALLET</div>
		<div className={style.card__nickname}>
			{walletId
				? `${walletId.substring(0, 4)}...${walletId.substring(
						walletId.length - 4,
						walletId.length
				  )}`
				: ''}
		</div>
		{isBlocked && (
			<div className={style.userPage__blockedAlert}>
				<p className="body-small-font">
					{userProfile.isSelf
						? langService.getTranslationByPath('user', 'yourAccountBlocked')
						: langService.getTranslationByPath('user', 'userBlocked')}
				</p>
			</div>
		)}
		<div className={style.card__buttons}>
			{isSelf &&
				<Button
					onClick={openSettingsModal}
					classNames={[style.card__buttons__firstButton]}
					size="small"
					fontSize="small"
					heightToWidth="high"
					height={48}
				>
					Settings
				</Button>
			}
			<Button
				onClick={copyWalletToClipboard}
				classNames={[style.card__buttons__secondButton]}
				size="small"
				fontSize="small"
				buttonType="transparent"
				height={50}
			>
				Copy wallet
			</Button>
		</div>
	</div>
	)
})