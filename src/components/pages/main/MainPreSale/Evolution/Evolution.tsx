import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/Evolution/Evolution.module.scss';
import evolution from 'static/images/MainPage/evolution.png';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';

export const Evolution: React.FC = () => {
	return (
		<section className={style.section}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.wrapper}>
					<h1 className={cx(style.title, 'headline-semi-large-font')}>
						Avatar evolution
					</h1>
					<div className={style.content}>
						<picture>
							<source srcSet={evolution} media="(min-width: 768px)" />
							<img
								src={evolution}
								alt="evolution"
								className={style.evolution}
								loading={'lazy'}
							/>
						</picture>
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
};
