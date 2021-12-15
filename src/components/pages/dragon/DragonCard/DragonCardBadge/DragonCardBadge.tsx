import React from 'react';
import cx from 'classnames';

import style from 'components/pages/dragon/DragonCard/DragonCardBadge/DragonCardBadge.module.scss';

interface IDragonCardBadge {
	icon: React.ReactNode;
	title: string;
	content?: string | number;
	id?: string;
}

export const DragonCardBadge: React.FC<IDragonCardBadge> = (props) => {
	const { icon, title, content, id } = props;

	return (
		<div className={style.dragonCardBadgeWrapper} id={id}>
			{icon}
			<div>
				<div className={cx(style.title, 'body-small-font', 'moon-font-color')}>{title}</div>
				<div className={style.content}>{content}</div>
			</div>
		</div>
	);
};
