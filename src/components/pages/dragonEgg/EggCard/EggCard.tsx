import React from 'react';
import cx from 'classnames';

import style from 'components/pages/dragonEgg/EggCard/EggCard.module.scss';
import { Egg as EggModel } from 'models/egg/Egg';
import { Button } from 'components/common/buttons/Button/Button';
import { EDragonType } from 'interfaces/Dragon';
import { langService } from 'services/LangService';
import { EggTypeBadge } from 'components/egg/EggTypeBadge/EggTypeBadge';
import { SimpleTimer } from 'components/common/SimpleTimer/SimpleTimer';
import { EAsyncState } from 'enum/async';

interface IEggCard
	extends Pick<EggModel, 'id' | 'type' | 'image' | 'hatchEgg' | 'transactionState'> {
	canUserManageEgg: boolean;
	canUserBreakEgg: boolean;
	eggsBreakTime: number;
}

export const EggCard: React.FC<IEggCard> = ({
	id,
	type,
	image,
	canUserManageEgg,
	canUserBreakEgg,
	eggsBreakTime,
	hatchEgg,
	transactionState,
}) => {
	return (
		<div className={style.eggCardWrapper}>
			<div
				className={cx(style.wrapperInside, style[type || EDragonType.Common])}
				style={{ backgroundImage: `url(${image})` }}
			>
				<div className={style.cardHeader}>
					<div className={style.idTypeWrapper}>
						<span className={cx('body-small-font', style.id)}>#{id}</span>
						<EggTypeBadge type={type} />
					</div>
					<div className={style.breakButton}>
						{canUserManageEgg &&
							(canUserBreakEgg ? (
								<Button
									fullWidth
									size={'medium'}
									onClick={hatchEgg}
									isLoading={transactionState === EAsyncState.PENDING}
								>
									{langService.getTranslationByPath('eggPage', 'breakEggButton')}
								</Button>
							) : (
								<SimpleTimer timestamp={eggsBreakTime} />
							))}
					</div>
				</div>
			</div>
		</div>
	);
};
