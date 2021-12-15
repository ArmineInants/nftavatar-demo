import React from 'react';

import style from 'components/pages/arena/BattleResult/BattleResult.module.scss';

import { ExitIcon } from 'components/common/icons/ExitIcon';
import { Button } from 'components/common/buttons/Button/Button';

import { langService } from 'services/LangService';

import { ERoute } from 'enum/route';
import { Dragon } from 'models/dragon/Dragon';

interface BattleResultProps {
	isCurrentUserWon: boolean;
	dragon: Pick<Dragon, 'name' | 'image'>;
	onCancel: () => void;
	onLinkButton?: () => void;
}

export const BattleResult: React.FC<BattleResultProps> = ({
	isCurrentUserWon,
	dragon,
	onCancel,
	onLinkButton,
}) => {
	return (
		<div className={style.battleResult}>
			<div className={style.box}>
				<div className={style.content}>
					<h1 className={style.title}>
						{isCurrentUserWon
							? langService.getTranslationByPath('battle', 'result', 'youWon')
							: langService.getTranslationText(
									(path) => path('battle', 'result', 'nameOfWinningDragon'),
									(t) => t('' + dragon.name)
							  )}
					</h1>
					<h6 className={'headline-micro-font'}>
						{isCurrentUserWon
							? langService.getTranslationByPath('battle', 'result', 'yourDragon')
							: langService.getTranslationByPath('battle', 'result', 'hisDragon')}
					</h6>
					<img className={style.dragonImage} src={dragon.image} alt="Dragon" />
					<Button
						onClick={onLinkButton && onLinkButton}
						to={ERoute.Arena}
						size="medium"
						fontSize="small"
						elevation={false}
					>
						{langService.getTranslationByPath('common', 'goToArena')}
					</Button>
				</div>

				<div onClick={onCancel} className={style.exit}>
					<ExitIcon className={style.exitIcon} />
				</div>
			</div>
		</div>
	);
};
