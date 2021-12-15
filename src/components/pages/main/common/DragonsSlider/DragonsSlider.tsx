import React from 'react';
import cx from 'classnames';

import { Button } from 'components/common/buttons/Button/Button';
import { DragonSmartList } from 'components/lists/dragons/DragonSmartList';
import { EDragonSmartListTheme } from 'enum/dragonList';
import { DragonListController } from 'controllers/dragon/DragonListController';
import styles from 'components/pages/main/common/DragonsSlider/DragonsSlider.module.scss';
import { ERoute } from 'enum/route';
import { langService } from 'services/LangService';

interface IDragonsSlider {
	title: React.ReactNode;
	description: string;
	buttonText?: string;
	buttonClass?: string;
	searchParams?: URLSearchParams;
	listController: DragonListController | undefined;
}

export const DragonsSlider: React.FC<IDragonsSlider> = ({
	title,
	description,
	buttonText = langService.getTranslationByPath('common', 'viewAll'),
	buttonClass,
	searchParams,
	listController,
}) => {
	const linkTo = searchParams ? `${ERoute.Marketplace}?${searchParams}` : ERoute.Marketplace;

	return (
		<React.Fragment>
			<div className={styles['dragons__header']}>
				<div>
					<h3
						className={cx(
							styles['dragons__subtitle'],
							'headline-medium-font',
							'primary-font-color'
						)}
					>
						{title}
					</h3>
					<p className={cx('body-semi-large-font', 'moon-font-color')}>{description}</p>
				</div>
				<div className="hidden-mobile">
					<Button
						classNames={[styles['dragons__button'], cx(buttonClass)]}
						to={linkTo}
						size="medium"
						elevation={false}
						icon
					>
						{buttonText}
					</Button>
				</div>
			</div>
			<div className={styles['dragons__slider']}>
				{listController && (
					<DragonSmartList
						theme={EDragonSmartListTheme.FULL}
						listController={listController}
						onCardActionClick={listController.onActionClick}
						isFilterVisible={false}
						isLoadMoreVisible={false}
						isPaginationVisible={false}
						isSearchVisible={false}
						isSortVisible={false}
						isCounterVisible={false}
						dragonListWrapperClass={styles['dragons__slider-list']}
						dragonListItemClass={styles['dragons__slider-item']}
					/>
				)}
			</div>
			<div className="show-mobile">
				<Button to={linkTo} size="medium" elevation={false} icon fullWidth>
					{buttonText}
				</Button>
			</div>
		</React.Fragment>
	);
};
