import React from 'react';
import cx from 'classnames';

import style from 'components/pages/dragon/GoToArena/GoToArena.module.scss';

import { VersusIcon } from 'components/common/icons/VersusIcon';
import { Button } from 'components/common/buttons/Button/Button';

import { EDragonStatus } from 'enum/DragonStatus';

import { langService } from 'services/LangService';

import { DragonPageController } from 'controllers/dragon/DragonPageController';

import { Dragon as DragonModel } from 'models/dragon/Dragon';

type IGoToArenaProps = Pick<DragonPageController, 'putToArena' | 'withDrawFromArena'> &
	Pick<DragonModel, 'status'>;

export const GoToArena: React.FC<IGoToArenaProps> = (props) => {
	const { status, putToArena, withDrawFromArena } = props;
	const isWithdrawFromArenaEnabled = status === EDragonStatus.InArena;
	const isPutToArenaEnabled = status === EDragonStatus.None;
	const isArenaDisabled = status === EDragonStatus.Selling || status === EDragonStatus.Siring;

	if (isArenaDisabled) return <></>;

	return (
		<div className={style.goToArenaContainer} id={'dragon_page_go_to_arena'}>
			<VersusIcon className={style.vsIcon} />

			<div className={style.texts}>
				{isPutToArenaEnabled && (
					<h2 className={'headline-semi-micro-font'}>
						{langService.getTranslationByPath('common', 'goToArena')}
					</h2>
				)}
				{isWithdrawFromArenaEnabled && (
					<h2 className={'headline-semi-micro-font'}>
						{langService.getTranslationByPath('dragon', 'isInTheArena')}
					</h2>
				)}

				{isPutToArenaEnabled && (
					<h5 className={cx('body-small-font ', style.secondText)}>
						{langService.getTranslationByPath('dragon', 'challengeOpponent')}
					</h5>
				)}
			</div>

			<div className={style.goToArenaButton}>
				<Button
					buttonType={isPutToArenaEnabled ? 'mars' : 'default'}
					icon={isPutToArenaEnabled}
					onClick={isPutToArenaEnabled ? putToArena : withDrawFromArena}
					fullWidth
				>
					{isPutToArenaEnabled
						? langService.getTranslationByPath('layout', 'startAction')
						: langService.getTranslationByPath('common', 'takeOut')}
				</Button>
			</div>
		</div>
	);
};
