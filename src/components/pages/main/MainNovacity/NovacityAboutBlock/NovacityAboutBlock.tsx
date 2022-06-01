import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainNovacity/NovacityAboutBlock/NovacityAboutBlock.module.scss';
import underline from './components/underline.svg';

export const NovacityAboutBlock: React.FC = () => {
	return (
		<section className={style.section} id={'novacity-block2-section'}>
			<div className={style.wrapper} id={'novacity-block2-row1'}>
				<h1 className={cx(style.title, 'h1-novacity')}>
					about novacity
				</h1>
				<p className={'p-novacity'}>
					Novacity is the center of WebScapes and is seemingly infinite. It is the embodiment of freedom - the cyber utopia where each identity is free of prejudice and pressure.
				</p>
			</div>
			<div className={cx(style.wrapper, style.row2)} id={'novacity-block2-row2'}>
				<h2 className={cx(style.title2, 'h2-novacity')}>
					EXPLORE THE CITY <br className='show-mobile' />OF THE <span>FUTURE<img src={underline} alt={''} /></span>
				</h2>
				<p className={'p-novacity'}>
					Anyone who enters the Novacity as Novatar discovers an advanced world of neon lights and futuristic architecture filled with liberal and like-minded people
				</p>
			</div>
		</section>
	);
};
