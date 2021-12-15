import React from 'react';
import cx from 'classnames';

import style from 'components/pages/dragon/DragonCard/DragonCard.module.scss';

import { DragonTypeBadge } from 'components/dragon/DragonTypeBadge/DragonTypeBadge';
import { DragonCardBadge } from 'components/pages/dragon/DragonCard/DragonCardBadge/DragonCardBadge';

import { TotalEarnedIcon } from 'components/common/icons/DragonCard/TotalEarnedIcon';
import { TotalWinsArenaIcon } from 'components/common/icons/DragonCard/TotalWinsArenaIcon';
import { TotalBreedIcon } from 'components/common/icons/DragonCard/TotalBreedIcon';

import { langService } from 'services/LangService';

import { Dragon as DragonModel } from 'models/dragon/Dragon';

interface IDragonCardProps
	extends Pick<
		DragonModel,
		| 'type'
		| 'image'
		| 'battleWinsAmount'
		| 'name'
		| 'status'
		| 'totalEarned'
		| 'totalBreed'
		| 'genesCount'
	> {
	wrapperClass?: string;
}

export const DragonCard: React.FC<IDragonCardProps> = (props) => {
	const {
		name,
		battleWinsAmount,
		image,
		type,
		totalEarned,
		totalBreed,
		wrapperClass,
		genesCount,
	} = props;
	return (
		<div className={cx(style.icon, wrapperClass)}>
			<div
				className={cx(style.iconInside, style[type])}
				style={{ backgroundImage: `url(${image})` }}
			>
				<div className={style.nameTypeWrapper}>
					<h2 className="headline-semi-micro-font overflow-ellipsis">{name}</h2>
					<DragonTypeBadge genesCount={genesCount} type={type} card={true} />
				</div>

				<div>
					<DragonCardBadge
						icon={<TotalEarnedIcon />}
						title={langService.getTranslationByPath('common', 'totalEarned')}
						content={`${totalEarned} ETH`}
						id={'dragon_card_total_earned'}
					/>
					<div className={style.infoInIcon}>
						<DragonCardBadge
							icon={<TotalWinsArenaIcon />}
							title={langService.getTranslationByPath('dragon', 'wins')}
							content={battleWinsAmount}
						/>
						<DragonCardBadge
							icon={<TotalBreedIcon />}
							title={langService.getTranslationByPath('dragon', 'breeds')}
							content={totalBreed}
						/>
					</div>
				</div>
			</div>
		</div>
	);
};
