import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainNovacity/NovacityAboutBlock/NovacityAboutBlock.module.scss';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';

export const NovacityAboutBlock: React.FC = () => {
	return (
		<section className={style.section} id={'novacity-block2-section'}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.wrapper} id={'novacity-block2'}>
					<div className={style.leftBlock}>
						<h1 className={cx(style.title, 'headline-semi-large-font')}>
							about novacity
						</h1>
						<div className={style.blocks}>
							<div className={style.block} id={'novacity-block2-1'}>
								<div className={style.textBlock}>
									<h4>GET Your Novatar</h4>
									<p className={'body-font-20'}>
										Buy your Novatar to gain a unique passing ticket into
										virtual life.
									</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
};
