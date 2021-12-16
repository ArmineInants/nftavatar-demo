import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/Evolution/Evolution.module.scss';

import child from './components/child.png';
import adult from './components/adult.png';

import { ReactComponent as Arrow } from './components/Arrow.svg';
import { ReactComponent as ArrowMob } from './components/Arrow-mob.svg';
import eclipse from 'static/images/MainPage/pre-sale-eclipse/eclipse-round.svg';

// import { langService } from 'services/LangService';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { isMobileWidth } from 'utils/responsive';

export const Evolution: React.FC = () => {
	return (
		<section className={style.section}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.wrapper}>
					<img src={eclipse} alt={''} className={style.eclipse} />
					<h1 className={cx(style.title, 'headline-semi-large-font')}>
						Avatar evolution
					</h1>
					<div className={style.content}>
						<picture>
							<source srcSet={child} media="(min-width: 768px)" />
							<img src={child} alt="pogba" className={style.pogba} />
						</picture>
						<picture>
							<source srcSet={adult} media="(min-width: 768px)" />
							<img src={adult} alt="pogba" className={style.pogba} />
						</picture>
						<div className={style.arrowBlock}>
							{/* <p>IN 30 Days</p> */}
							{isMobileWidth() ? <ArrowMob /> :  <Arrow />}
						</div>
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
};
