import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainNovacity/NovacityAboutBlock/NovacityAboutBlock.module.scss';

export const NovacityAboutBlock: React.FC = () => {
	return (
		<section className={style.section} id={'novacity-block2-section'}>
			<div className={style.wrapper}>
				<h1 className={cx(style.title, 'h1-novacity')}>
					about novacity
				</h1>
				<p className={'p-novacity'}>
					Novacity is the center of WebScapes and is seemingly infinite. It is the embodiment of freedom - the cyber utopia where each identity is free of prejudice and pressure.
				</p>
			</div>
		</section>
	);
};
