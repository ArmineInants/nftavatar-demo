import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainNovacity/NovacityMainBlock/NovacityMainBlock.module.scss';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { Button } from 'components/common/buttons/Button/Button';
import { viewportScrollTo } from 'utils/viewport';

export const NovacityMainBlock: React.FC = () => {
	return (
		<section className={style.section} id={'novacity-block1-section'}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.wrapper}>
					<div className={style.leftBlock}>
						<h1 className={cx(style.title, 'h1-novacity')}>
							Novacity
						</h1>
						<div className={style.textBlock}>
							<p className={'p-novacity'}>
								The Novacity is located in WebScapes - the world between the Blockchain and real life. It is meant to be the home for your new identities - the Novatars.
							</p>
						</div>
						<Button
							onClick={() => viewportScrollTo('novacity-block2-section')}
							size="medium"
							fontSize="small"
							elevation={false}
							width={145}
							height={64}
						>
							Explore
						</Button>
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
};
