import React from 'react';
import ReactDOM from 'react-dom';
import { observer } from 'mobx-react-lite';

import { Button } from 'components/common/buttons/Button/Button';
import { DragonTypeBadge } from 'components/dragon/DragonTypeBadge/DragonTypeBadge';

import Logo from 'static/icons/Header/Logo.png';
import { ReactComponent as Rays } from 'static/icons/BattleInvite/Rays.svg';
import { ReactComponent as MiniTimer } from 'static/icons/BattleInvite/MiniTimer.svg';

import { formatSec } from 'utils/formatDate';

import { controller } from 'controllers/RootController';

import { langService } from 'services/LangService';

import styles from 'components/pages/arena/battleInvite/BattleInvite.module.scss';

const applyStyleForTitle = (title: string, className: string, breakWord: boolean) => {
	const wordsArray = title.split(' ');

	return (
		<span>
			{wordsArray.slice(0, -1).join(' ')}
			{breakWord && <br />}
			<span className={className}> {wordsArray[wordsArray.length - 1]}&nbsp;</span>
		</span>
	);
};

export const BattleInvite: React.FC = observer(() => {
	const container = document.getElementById('root');
	const { requestsList, acceptBattleInvite, rejectBattleInvite } = controller.battleRequests;

	const lastRequest = requestsList[0];

	if (!lastRequest) {
		return null;
	}

	const { entity, timer } = lastRequest;
	const { defender, attacker } = entity.dragons;

	return container
		? ReactDOM.createPortal(
				<div className={styles.battleInviteWrapper}>
					<div className={styles.battleInvite}>
						<div className={styles.battleInvite__timer}>
							<div className={styles.battleInvite__timer__text}>
								{applyStyleForTitle(
									"let's fight!",
									styles['battleInvite__timer__text--coloredPart'],
									false
								)}
							</div>
							<div className={styles.battleInvite__timer__counter}>
								<span>
									<MiniTimer />
								</span>
								{formatSec(timer.currentTick ? timer.currentTick / 1000 : 0)
									.split('')
									.map((item, index, array) => {
										const isSeconds =
											index === array.length - 1 ||
											index === array.length - 2;

										return (
											<React.Fragment key={index}>
												{isSeconds ? <b>{item}</b> : item}
											</React.Fragment>
										);
									})}
							</div>
						</div>
						<div className={styles.battleInvite__firstDragon}>
							<div className={styles.battleInvite__dragonInfo}>
								<span className={styles.battleInvite__dragonInfo__owner}>
									{defender.owner?.nickname}
								</span>
								<span>{defender.name}</span>
								<span>
									<DragonTypeBadge
										genesCount={defender.genesCount}
										type={defender.type}
										isShowTypeLabel={false}
									/>
								</span>
							</div>
							<div className={styles.battleInvite__firstDragon__pic}>
								<img src={defender.image} style={{ height: 90, width: 80 }} />
							</div>
						</div>
						<div className={styles.battleInvite__battleControls}>
							<div className={styles.battleInvite__battleControls__backgroundImage}>
								<Rays />
							</div>
							<img
								className={styles.battleInvite__battleControls__priceIcon}
								src={Logo}
								alt={langService.getTranslationByPath('common', 'logo')}
								width={40}
								height={40}
							/>
							{applyStyleForTitle(
								langService.getTranslationByPath('pages', 'arena', 'offerToFight'),
								styles.battleInvite__battleControls__coloredPart,
								true
							)}
							<button className={styles.battleInvite__battleControls__detailButton}>
								{langService.getTranslationByPath(
									'pages',
									'arena',
									'battleInviteDetails'
								)}
							</button>
						</div>
						<div className={styles.battleInvite__secondDragon}>
							<div className={styles.battleInvite__secondDragon__pic}>
								<img src={attacker.image} style={{ height: 90, width: 80 }} />
							</div>
							<div className={styles.battleInvite__dragonInfo}>
								<span className={styles.battleInvite__dragonInfo__owner}>
									{attacker.owner?.nickname}
								</span>
								<span>{attacker.name}</span>
								<span>
									<DragonTypeBadge
										genesCount={attacker.genesCount}
										type={attacker.type}
										isShowTypeLabel={false}
									/>
								</span>
							</div>
						</div>
						<div className={styles.battleInvite__actions}>
							<div className={styles.battleInvite__actions__buttons}>
								<Button
									buttonType="default"
									classNames={[styles.battleInvite__actions__buttons__button]}
									onClick={() => rejectBattleInvite(entity.fightId)}
								>
									<span
										className={
											styles.battleInvite__actions__buttons__button__text
										}
									>
										{langService.getTranslationByPath('common', 'reject')}
									</span>
								</Button>
								<Button
									buttonType="mars"
									classNames={[styles.battleInvite__actions__buttons__button]}
									onClick={() => acceptBattleInvite(entity.fightId)}
								>
									<span
										className={
											styles.battleInvite__actions__buttons__button__text
										}
									>
										{langService.getTranslationByPath('common', 'accept')}
									</span>
								</Button>
							</div>
						</div>
					</div>
				</div>,
				container
		  )
		: null;
});
