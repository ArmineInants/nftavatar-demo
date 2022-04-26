import React from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';
import style from 'components/pages/main/MainPreSale/ListScroller/List.module.scss';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';

import { GalleryList, EGalleryType } from './GalleryList';

export const Gallery: React.FC = observer(() => {
	return (
		<section className={cx(style.mainSection, style.section)}>
			<ConstrainedBox>
				<h1 className={cx(style.title, 'headline-semi-large-font')}>Gallery</h1>
			</ConstrainedBox>
			<GalleryList type={EGalleryType.children} />
			<div id="web3" />
			<div className={style.adultBlock}>
				<h1 className={cx(style.adultTitle, 'headline-semi-large-font')}>Choose Your <br className={'show-tablet'} />Web3 identity</h1>
				<GalleryList type={EGalleryType.adult} />
			</div>
		</section>
	);
});
