import React from 'react';
import { observer } from 'mobx-react-lite';
import style from 'components/lists/dragons/DragonListHeader/DragonGoalPicker/DragonGoalPicker.module.scss';
import cx from 'classnames';
import { langService } from 'services/LangService';
import { DragonListController } from 'controllers/dragon/DragonListController';
import { EDragonStatus } from 'enum/DragonStatus';
import { map } from 'lodash';

interface IDragonGoalPickerProps {
	listController: DragonListController;
	goalList: EDragonStatus[];
}

const getGoalLabel = (goal: EDragonStatus): string => {
	switch (goal) {
		case EDragonStatus.Siring:
			return langService.getTranslationByPath('common', 'siring');
		case EDragonStatus.Selling:
			return langService.getTranslationByPath('common', 'forSale');
		case EDragonStatus.InArena:
			return langService.getTranslationByPath('common', 'arena');
		default:
			return langService.getTranslationByPath('common', 'other');
	}
};

export const DragonGoalPicker: React.FC<IDragonGoalPickerProps> = observer(
	({ listController, goalList }) => {
		const { changeGoal, params } = listController;

		const selectedStatuses = params.status || [];

		return (
			<div className={style.dragonGoalPicker}>
				{map(goalList, (value) => {
					const isActive = selectedStatuses.includes(value);
					return (
						<div
							className={cx({
								[style.goalItemWrapper]: true,
								[style.active]: isActive,
							})}
							key={value}
							onClick={() => changeGoal(value)}
						>
							<span
								className={cx({
									'accent-font-color': isActive,
									[style.labelActive]: isActive,
								})}
							>
								{getGoalLabel(value)}
							</span>
						</div>
					);
				})}
			</div>
		);
	}
);
