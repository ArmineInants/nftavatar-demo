import React from 'react';
import cx from 'classnames';
import { Link } from 'react-router-dom';

import { PlusIcon } from 'components/common/icons/PlusIcon';
import { langService } from 'services/LangService';
import { ERoute } from 'enum/route';
import { dragonListParamsToUrlParams } from 'utils/url';
import { EDragonStatus } from 'enum/DragonStatus';
import { dragonsLimit } from 'constants/layout';
import style from 'components/dragon/AddDragonCard/AddDragonCard.module.scss';

export const AddDragonCard: React.FC = () => {
	return (
		<Link
			className={style.addDragonCard}
			to={`${ERoute.Marketplace}?${dragonListParamsToUrlParams({
				page: 1,
				from: 0,
				limit: dragonsLimit,
				status: [EDragonStatus.Selling],
			})}`}
		>
			<PlusIcon width={32} height={32} />
			<h6
				className={cx(
					'headline-semi-micro-font',
					'primary-font-color',
					style.addDragonCard__title
				)}
			>
				{langService.getTranslationByPath('profile', 'dragonList', 'addDragonCard')}
			</h6>
		</Link>
	);
};
