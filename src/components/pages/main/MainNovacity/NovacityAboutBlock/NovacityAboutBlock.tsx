import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainNovacity/NovacityAboutBlock/NovacityAboutBlock.module.scss';
import underline from './components/underline.svg';
import { isMobileWidth } from 'utils/responsive';

export const NovacityAboutBlock: React.FC = () => {
	return (
		<section className={style.section2} id={'novacity-block2-section'}>
			<div className={style.wrapper} id={'novacity-block2-row1'}>
				<h1 className={cx(style.title, 'h1-novacity')}>
					about novatarcity
				</h1>
				<p className={'p-novacity'}>
					{isMobileWidth() ? 'All Novatars can have their own apartments. Also anyone can get a "personal floor" and place ads in it.' : 'All Novatars can have their own apartments. Also anyone can get a "personal floor" and place ads in it. Casino and Cabaret are the first constructed extra floors of the NovatarCity.'}
				</p>
			</div>
			<div className={cx(style.wrapper, style.row2)} id={'novacity-block2-row2'}>
				<h2 className={cx(style.title2, 'h2-novacity')}>
					EXPLORE THE CITY <br className='show-mobile' />OF THE <span>FUTURE<img src={underline} alt={''} /></span>
				</h2>
				<p className={'p-novacity'}>
					{isMobileWidth() ? 'Discover the neon lights and futuristic architecture world and enter the Novatar community of liberal like-minded people.' : 'Anyone who enters the NovatarCity as Novatar discovers an advanced world of neon lights and futuristic architecture filled with liberal and like-minded people'}
				</p>
			</div>
		</section>
	);
};
