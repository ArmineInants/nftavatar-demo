import React from 'react';
import cx from 'classnames';

import { DragonTypeBadge } from 'components/dragon/DragonTypeBadge/DragonTypeBadge';
import { Button } from 'components/common/buttons/Button/Button';
import { IBattle } from 'interfaces/Battle';
import { EDragonType } from 'interfaces/Dragon';
import styles from 'components/pages/arena/Battles/BattleItem/BattleItem.module.scss';
import versusSvg from 'static/images/VersusBattle.svg';
import { langService } from 'services/LangService';

interface BattleItemProps {
	battle: IBattle;
	onViewClick: (battle: IBattle) => void;
}

export const BattleItem: React.FC<BattleItemProps> = ({ battle, onViewClick }) => {
	const { defender, attacker } = battle.dragons;

	return (
		<div
			className={cx(
				styles.battleItem,
				styles[`defender${EDragonType[defender.type]}`],
				styles[`attacker${EDragonType[attacker.type]}`]
			)}
		>
			<div className={cx(styles.battleItemDragon, styles.battleItemDragonLeft)}>
				<div className={styles.battleItemImg}>
					<img src={defender.image} alt="" loading="lazy" />
				</div>
				<div className={styles.battleItemInfo}>
					<h5 className="body-micro-font ghost-primary-font-color overflow-ellipsis">
						{defender.owner?.nickname}
					</h5>
					<h4
						className={cx(
							styles.battleItemInfoName,
							'body-medium-font',
							'primary-font-color',
							'overflow-ellipsis'
						)}
					>
						{defender.name}
					</h4>
					<div className={styles.battleItemInfoType}>
						<DragonTypeBadge genesCount={defender.genesCount} type={defender.type} />
					</div>
				</div>
			</div>
			<div className={styles.battleItemViewFight}>
				<img src={versusSvg} alt="" loading="lazy" />
				<Button onClick={() => onViewClick(battle)} fullWidth>
					{langService.getTranslationByPath('common', 'viewFight')}
				</Button>
			</div>
			<div className={cx(styles.battleItemDragon, styles.battleItemDragonRight)}>
				<div className={styles.battleItemInfo}>
					<h5 className="body-micro-font ghost-primary-font-color overflow-ellipsis">
						{attacker.owner?.nickname}
					</h5>
					<h4
						className={cx(
							styles.battleItemInfoName,
							'body-medium-font',
							'primary-font-color',
							'overflow-ellipsis'
						)}
					>
						{attacker.name}
					</h4>
					<div className={styles.battleItemInfoType}>
						<DragonTypeBadge genesCount={attacker.genesCount} type={attacker.type} />
					</div>
				</div>
				<div className={styles.battleItemImg}>
					<img src={attacker.image} alt="" loading="lazy" />
				</div>
			</div>
		</div>
	);
};
