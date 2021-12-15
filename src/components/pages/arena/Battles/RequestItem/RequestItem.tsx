import React from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';

import { DragonTypeBadge } from 'components/dragon/DragonTypeBadge/DragonTypeBadge';
import { Button } from 'components/common/buttons/Button/Button';
import { IBattle } from 'interfaces/Battle';
import { EDragonType } from 'interfaces/Dragon';
import { RightArrowIcon } from 'components/common/icons/RightArrowIcon';
import { langService } from 'services/LangService';
import { formatSec } from 'utils/formatDate';
import { TimerController } from 'controllers/util/TimerController';
import сlockSvg from 'static/icons/ClockIcon.svg';
import styles from 'components/pages/arena/Battles/RequestItem/RequestItem.module.scss';

interface RequestItemProps {
	request: IBattle;
	timer?: TimerController;
	onView?: (fightId: string) => void;
	onReject: (fightId: string) => void;
	onAccept: (fightId: string) => void;
	isOnlyAttacker?: boolean;
}

interface RequestTimeProps {
	time: number;
}

const RequestTime: React.FC<RequestTimeProps> = ({ time }) => (
	<div className={styles.requestItemTimerTime}>
		{formatSec(time / 1000)
			.split('')
			.map((item, index, array) => {
				const isSeconds = index === array.length - 1 || index === array.length - 2;

				return (
					<React.Fragment key={index}>{isSeconds ? <b>{item}</b> : item}</React.Fragment>
				);
			})}
	</div>
);

export const RequestItem: React.FC<RequestItemProps> = observer(
	({ request, timer, onView, onReject, onAccept, isOnlyAttacker = false }) => {
		const { defender, attacker } = request.dragons;

		const firstDragon = isOnlyAttacker ? attacker : defender;
		const secondDragon = isOnlyAttacker ? defender : attacker;

		return (
			<div
				className={cx(
					styles.requestItem,
					styles[`firstDragon${EDragonType[firstDragon.type]}`],
					styles[`secondDragon${EDragonType[secondDragon.type]}`],
					isOnlyAttacker && styles.isOnlyAttacker
				)}
			>
				<div className={styles.requestItemHeader}>
					<div className={cx(styles.requestItemDragon, styles.requestItemDragonLeft)}>
						<div className={styles.requestItemImg}>
							<img src={firstDragon.image} alt="" loading="lazy" />
						</div>
						<div className={styles.requestItemInfo}>
							<h5 className="body-micro-font ghost-primary-font-color overflow-ellipsis">
								{firstDragon.owner?.nickname}
							</h5>
							<h4
								className={cx(
									styles.requestItemInfoName,
									'body-medium-font',
									'primary-font-color',
									'overflow-ellipsis'
								)}
							>
								{firstDragon.name}
							</h4>
							<div className={styles.requestItemInfoType}>
								<DragonTypeBadge
									genesCount={firstDragon.genesCount}
									type={firstDragon.type}
								/>
							</div>
						</div>
					</div>

					<div
						className={cx(styles.requestItemTimer, !isOnlyAttacker && 'hidden-mobile')}
					>
						<img src={сlockSvg} alt="" loading="lazy" />
						<RequestTime time={timer?.currentTick || 0} />
					</div>

					{onView && (
						<div className={cx(styles.detailsButtonMobileWrapper, 'show-mobile')}>
							<Button
								classNames={[styles.detailsButtonMobile]}
								onClick={() => onView(request.fightId)}
							>
								{langService.getTranslationByPath(
									'pages',
									'arena',
									'battleInviteDetails'
								)}
							</Button>
						</div>
					)}

					{!isOnlyAttacker && (
						<div
							className={cx(styles.requestItemDragon, styles.requestItemDragonRight)}
						>
							<div className={styles.requestItemInfo}>
								<h5 className="body-micro-font ghost-primary-font-color overflow-ellipsis">
									{secondDragon.owner?.nickname}
								</h5>
								<h4
									className={cx(
										styles.requestItemInfoName,
										'body-medium-font',
										'primary-font-color',
										'overflow-ellipsis'
									)}
								>
									{secondDragon.name}
								</h4>
								<div className={styles.requestItemInfoType}>
									<DragonTypeBadge
										genesCount={secondDragon.genesCount}
										type={secondDragon.type}
									/>
								</div>
							</div>
							<div className={styles.requestItemImg}>
								<img src={secondDragon.image} alt="" loading="lazy" />
							</div>
						</div>
					)}
				</div>

				<div className={styles.requestItemFooter}>
					<div>
						<Button
							classNames={[styles.actionButton]}
							onClick={() => onReject(request.fightId)}
						>
							{langService.getTranslationByPath('common', 'reject')}
						</Button>
					</div>

					{onView && (
						<div className="hidden-mobile">
							<button
								className={styles.detailsButton}
								onClick={() => onView(request.fightId)}
							>
								<span className={styles.detailsButtonText}>
									{langService.getTranslationByPath(
										'pages',
										'arena',
										'battleInviteDetails'
									)}
								</span>{' '}
								<RightArrowIcon fill="#AD8EF5" width={16} height={16} />
							</button>
						</div>
					)}

					{!isOnlyAttacker && (
						<div className={cx(styles.requestItemTimerWrapper, 'show-mobile')}>
							<div className={styles.requestItemTimer}>
								<img src={сlockSvg} alt="" loading="lazy" />
								<RequestTime time={timer?.currentTick || 0} />
							</div>
						</div>
					)}

					<div>
						<Button
							classNames={[styles.actionButton, styles.acceptButton]}
							onClick={() => onAccept(request.fightId)}
							buttonType="void"
						>
							{langService.getTranslationByPath('common', 'accept')}
						</Button>
					</div>
				</div>
			</div>
		);
	}
);
