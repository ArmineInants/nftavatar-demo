import React from 'react'
import { observer } from 'mobx-react-lite';
import style from './avatar.card.module.scss';
import reservedAvatarImg from 'static/images/novatarChild.png';
import { Button } from 'components/common/buttons/Button/Button';
import { AvatarModel } from 'models/avatar.model';
import { Timer } from 'components/pages/main/MainPreSale/MainScreen/Timer/Timer';
import cx from 'classnames';
import DateIcon from 'static/icons/Profile/DateIcon.svg';


interface Props {
	avatar: AvatarModel;
	index: number;
}

const AvatarCard: React.FC<Props> = observer(({ avatar, index}) => {
	return (
		<div className={style.avatars__avatar}>
			<div className={style.border} />
			{!!avatar.growUpDate && avatar.isMinted && !avatar.canGrowUp &&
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
			<img className={style.novatarImg} src={(!!avatar.isMinted && avatar.novatarSmallUrl) || reservedAvatarImg} alt={'Novatar child'} />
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
				{!!avatar.canClaim && !avatar.isMinted &&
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
				{!!avatar.isMinted &&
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