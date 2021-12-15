import React from 'react';
import cx from 'classnames';

import style from 'components/egg/EggTypeBadge/EggTypeBadge.module.scss';
import { EEggType } from 'interfaces/Egg';
import { GradientText } from 'components/common/GradientText/GradientText';

interface IEggTypeBadge {
	type: EEggType;
}

export const EggTypeBadge: React.FC<IEggTypeBadge> = ({ type }) => (
	<div
		className={cx({
			[style.eggTypeBadgeWrapper]: true,
			[style[type.toUpperCase()]]: true,
			'body-micro-font': true,
		})}
	>
		{type === EEggType.Random ? <GradientText>{type}</GradientText> : type}
	</div>
);
