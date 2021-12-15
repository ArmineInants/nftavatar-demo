import React from 'react';
import cx from 'classnames';
import style from 'components/dragon/BreedDragonCard/BreedDragonCard.module.scss';
import { LockIcon } from 'components/common/icons/dragon/LockIcon';
import { ERoute } from 'enum/route';
import { Link } from 'react-router-dom';
import { langService } from 'services/LangService';

export const BreedDragonCard: React.FC = () => {
	return (
		<Link className={style.breedDragonCard} to={ERoute.BreedDragon}>
			<LockIcon />
			<h6
				className={cx(
					'headline-semi-micro-font',
					'primary-font-color',
					style.breedDragonCard__title
				)}
			>
				{langService.getTranslationByPath('common', 'breed')}
			</h6>
			<span
				className={cx(
					'body-small-font',
					'moon-font-color',
					style.breedDragonCard__subtitle
				)}
			>
				{langService.getTranslationByPath('profile', 'dragonList', 'breedCard')}
			</span>
		</Link>
	);
};
