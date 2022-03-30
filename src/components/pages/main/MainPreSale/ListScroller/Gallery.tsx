import React from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';
import LazyLoad from 'react-lazyload';
import style from 'components/pages/main/MainPreSale/ListScroller/List.module.scss';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';

import { AdultList } from './AdultList';
import { ChildrenList } from './ChildrenList';

export const Gallery: React.FC = observer(() => {
	return (
		<section className={cx(style.mainSection, style.section)}>
			<ConstrainedBox>
				<h1 className={cx(style.title, 'headline-semi-large-font')}>Gallery</h1>
			</ConstrainedBox>
			<LazyLoad className={style.lazyLoadBlock} offset={500}>
				<ChildrenList />
				<AdultList />
			</LazyLoad>
		</section>
	);
});
