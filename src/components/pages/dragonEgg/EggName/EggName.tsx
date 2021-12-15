import React from 'react';
import style from 'components/pages/dragonEgg/EggName/EggName.module.scss';
import cx from 'classnames';
import { EEntityType } from 'enum/entity';
import { ShareIcon } from 'components/common/icons/ShareIcon';
import { ShareController } from 'controllers/util/ShareController';
import { Egg as EggModel } from 'models/egg/Egg';
import { langService } from 'services/LangService';

type IEggName = Pick<EggModel, 'id'> & Pick<ShareController, 'openShare'>;

export const EggName: React.FC<IEggName> = ({ id, openShare }) => {
	return (
		<div className={style.nameWrapper}>
			<div className={style.nameShare}>
				<div className={style.nameContainer}>
					<div className={cx('headline-medium-font', 'primary-font-color', style.name)}>
						{langService.getTranslationByPath('eggPage', 'eggName')}
					</div>
				</div>
				<div className={style.shareContainer}>
					<button
						className={style.shareButton}
						onClick={() => openShare(EEntityType.DRAGON, id)}
					>
						<ShareIcon />
					</button>
				</div>
			</div>
			<div className={cx('body-medium-font', style.dragonId)}>#{id}</div>
		</div>
	);
};
