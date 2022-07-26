import React, { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite';
import style from './avatar.card.module.scss';
import reservedAvatarImg from 'static/images/novatarChild.png';
import { AvatarModel} from 'models/avatar.model';
import { Timer } from 'components/pages/main/MainPreSale/MainScreen/Timer/Timer';
import cx from 'classnames';
import DateIcon from 'static/icons/Profile/DateIcon.svg';
import { controller } from 'controllers/RootController';
import { Button } from 'components/common/buttons/Button/Button';


interface Props {
	avatar: AvatarModel
	index: number
}

const AvatarCard: React.FC<Props> = observer(({ avatar, index}) => {
	const {isPublicsaleDateNotExpired} = controller.home;
	const [isGrowUpDateNotExpired, setIsGrowUpDateNotExpired] = useState(new Date().getTime() < avatar.growUpDate);
	useEffect(() => {
		let checkGrowupInterval: any = null;

		if (avatar.isGrowTimerShown && isGrowUpDateNotExpired && !checkGrowupInterval) {
			checkGrowupInterval = setInterval(() => {
				setIsGrowUpDateNotExpired(new Date().getTime() < avatar.growUpDate);
			}, 1000);
		} else if (!isGrowUpDateNotExpired && checkGrowupInterval) {
			clearInterval(checkGrowupInterval);
			setIsGrowUpDateNotExpired(false)
		}
	}, [isGrowUpDateNotExpired]);

	const renderActionButtons = () => {
		if (isPublicsaleDateNotExpired) {
			return (
				<Button
					accent
					buttonType="default"
					disabled
					size="small"
				>
					Mint is soon
				</Button>
			);
		}
		if (avatar.mintedAt) {
			return (
				<Button
					accent
					buttonType="default"
					isLoading={avatar.mining}
					disabled={isGrowUpDateNotExpired}
					size="small"
					onClick={() => avatar.growUp()}
				>
					make an adult
				</Button>
			);
		}
		// if (avatar.canClaim) {
			return (
				<Button
					accent
					buttonType="default"
					isLoading={avatar.mining}
					size="small"
					onClick={() => avatar.claim()}
				>
					Mint
				</Button>
			);
		// }
	}
	return (
		<div className={style.avatars__avatar}>
			<div className={style.border} />
			{avatar.isGrowTimerShown && isGrowUpDateNotExpired &&
				<div className={cx(style.timerWrap)}>
					<div className={cx(style.timerOuter, 'hidden-mobile')}>
						<Timer
							title={''}
							deadlineDate={avatar.growUpDate}
							theme="smallBobble"
							isReminderVisible={false}
							noBackground
							compact
						/>
					</div>
					<img alt="" className={cx(style.dateIcon, 'show-mobile')} src={DateIcon} />
					<div className={cx(style.tooltip, index % 2 === 0 && style.leftTooltip)}>
						<p>Before access to «Make an adult»</p>
						<Timer
							title={''}
							deadlineDate={avatar.growUpDate}
							theme="smallBobble"
							isReminderVisible={false}
							noBackground
							compact
						/>
					</div>
				</div>
			}

			<img className={style.novatarImg}
				src={(avatar.getImgUrl(AvatarModel.IMG_SIZE.med)) || reservedAvatarImg}
				alt={'Novatar child'}
			/>

			{(!avatar.grownAt || isPublicsaleDateNotExpired) &&
				<div className={style.actionBtn}>
					{renderActionButtons()}
				</div>
			}
		</div>
	)
})

export {
	AvatarCard
}