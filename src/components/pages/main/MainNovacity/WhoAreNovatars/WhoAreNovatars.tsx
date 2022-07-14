import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainNovacity/WhoAreNovatars/WhoAreNovatars.module.scss';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import board from './components/board.svg';
// import questionMark1 from './components/question1.svg';
// import questionMark2 from './components/question2.svg';
import { isMobileOrTabletWidth } from 'utils/responsive';

export const WhoAreNovatars: React.FC = () => {
	return (
		<section className={style.section3} id={'novacity-block3-section'}>
			<ConstrainedBox boxClass={style.box}>
				{!isMobileOrTabletWidth() && <img src={board} alt={''} className={cx(style.board, 'hidden-tablet')} loading='lazy' />}
				<div className={style.wrapper}>
					<h1 className={cx(style.title, 'h1-novacity')}>
						{/* {!isMobileWidth() && <img src={questionMark1} alt={''} className={cx(style.question1, 'hidden-mobile')} />} */}
						who are novatars
						{/* {!isMobileWidth() && <img src={questionMark2} alt={''} className={cx(style.question2, 'hidden-mobile')} />} */}
					</h1>
					<p className={'p-novacity'}>
						{isMobileOrTabletWidth() ?  'The NovatarCity is set in the WebScapes - the world between the Blockchain and real life' : 'Novatars are meta-bodies created to navigate the NovatarCity. They enter WebScapes as unique babies and can grow up into adults 14 days after the Reveal.'}
					</p>
				</div>
			</ConstrainedBox>
		</section>
	);
};
