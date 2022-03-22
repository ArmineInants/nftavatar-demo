import React from 'react';
import classnames from 'classnames';

import style from './InfoCard.module.scss';


interface IInfoCard {
	icon: React.ReactNode;
	firstLabel: string;
	secondLabel: string;
	className?: string;
}

const InfoCard: React.FC<IInfoCard> = ({
	icon,
  firstLabel,
  secondLabel,
  className,
}) => (
	<div className={classnames(style.infoCard, className)}>
		<div className={style.infoCard__icon}>
			{icon}
		</div>
		<div className={style.infoCard__content}>
			<div className={style.infoCard__content__firstLabel}>
				{firstLabel}
			</div>
			{secondLabel}
		</div>
	</div>
);

export default InfoCard;
