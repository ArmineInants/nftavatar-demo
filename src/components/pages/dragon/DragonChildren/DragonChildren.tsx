import React from 'react';
import { observer } from 'mobx-react-lite';
import cx from 'classnames';

import style from 'components/pages/dragon/DragonChildren/DragonChildren.module.scss';
import { DragonSmartList } from 'components/lists/dragons/DragonSmartList';
import { EDragonSmartListTheme } from 'enum/dragonList';
import { langService } from 'services/LangService';

import { controller } from 'controllers/RootController';

export const DragonChildren: React.FC = observer(() => {
	const { dragonPage } = controller;

	if (!dragonPage) {
		return null;
	}

	const dragonListController = dragonPage.childrenListController;

	return (
		<div className={style.dragonChildren}>
			<h2
				className={cx(
					style.dragonChildren__title,
					'headline-micro-font',
					'primary-font-color'
				)}
			>
				{langService.getTranslationByPath('dragon', 'children')}
			</h2>
			<div>
				{dragonListController && (
					<DragonSmartList
						listController={dragonListController}
						isFilterVisible={false}
						isSearchVisible={false}
						isPaginationVisible={false}
						isSortVisible={false}
						isGoalVisible={false}
						isCounterVisible={false}
						isDragonIdShown={false}
						theme={EDragonSmartListTheme.MINI}
					/>
				)}
			</div>
		</div>
	);
});
