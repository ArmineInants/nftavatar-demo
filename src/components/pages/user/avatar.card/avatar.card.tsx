import React from 'react'
import { observer } from 'mobx-react-lite';
import style from './avatar.card.module.scss';
import reservedAvatarImg from 'static/images/novatarChild.png';
import { Button } from 'components/common/buttons/Button/Button';
import { AvatarModel} from 'models/avatar.model';
import { Timer } from 'components/pages/main/MainPreSale/MainScreen/Timer/Timer';
import cx from 'classnames';
import DateIcon from 'static/icons/Profile/DateIcon.svg';
import { controller } from 'controllers/RootController';


interface Props {
	avatar: AvatarModel
	index: number
}

// interface ActionRenderProps {
// 	avatar: AvatarModel;
// 	mintStarted: boolean;
// }

const ActionRender: any =({avatar, mintStarted}) => {
	if (!mintStarted) {
		return (
			<>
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
			</>
		);
	}
	if (avatar.mintedAt) {
		return (
			<Button
				accent
				buttonType="default"
				isLoading={avatar.mining}
				disabled={!avatar.canGrowUp}
				size="small"
				onClick={() => avatar.growUp()}
			>
				make an adult
			</Button>
		);
	}
	if (avatar.canClaim) {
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
	}
};

const AvatarCard: React.FC<Props> = observer(({ avatar, index}) => {
	console.log(avatar.canGrowUp)
	const {isPublicsaleDateNotExpired} = controller.home;
	return (
		<div className={style.avatars__avatar}>
			<div className={style.border} />
			{avatar.isGrowTimerShown &&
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
				src={(avatar.getImgUrl(AvatarModel.IMG_SIZE.large)) || reservedAvatarImg}
				alt={'Novatar child'}
			/>

			{!avatar.grownAt && avatar.isReserved &&
				<div className={style.actionBtn}>
					<ActionRender avatar={avatar} mintStarted={!isPublicsaleDateNotExpired} />
				</div>
			}
		</div>
	)
})

export {
	AvatarCard
}