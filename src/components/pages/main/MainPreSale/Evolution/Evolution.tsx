import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/Evolution/Evolution.module.scss';

// import child from './components/child.png';
import evolution from 'static/images/MainPage/evolution.png';

// import { ReactComponent as Arrow } from './components/Arrow.svg';
// import { ReactComponent as ArrowMob } from './components/Arrow-mob.svg';
// import eclipse from 'static/images/MainPage/pre-sale-eclipse/eclipse-round.svg';

// import { langService } from 'services/LangService';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
// import { BlurredFigure } from 'components/common/BlurredFigure/BlurredFigure';

// import { isMobileWidth } from 'utils/responsive';

export const Evolution: React.FC = () => {
	return (
		<section className={style.section}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.wrapper}>
					{/* <BlurredFigure className={style.eclipse} figure="ellipse" /> */}
					{/*<img src={eclipse} alt={''} className={style.eclipse} />*/}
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
