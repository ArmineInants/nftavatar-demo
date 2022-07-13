import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainNovacity/NovacityMainBlock/NovacityMainBlock.module.scss';

import { controller } from 'controllers/RootController';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { Button } from 'components/common/buttons/Button/Button';
import { isMobileOrTabletWidth } from 'utils/responsive';
import { Timer } from '../../MainPreSale/MainScreen/Timer/Timer';
import { viewportScrollTo } from 'utils/viewport';
import { observer } from 'mobx-react-lite';

export const NovacityMainBlock: React.FC = observer(() => {
	const { scrollIntoView } = controller.home.appearingNovacity;
	const { isPresaleDateNotExpired, presaleDate } = controller.home;

	return (
		<section className={style.section} id={'novacity-block1-section'}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.wrapper}>
					<h1 className={cx(style.title, 'h1-novacity')}>
						NovatarCity
					</h1>
					<div className={style.textBlock}>
						<p className={'p-novacity'}>
							{isMobileOrTabletWidth() ? <>Novatars enter WebScapes as <br className={cx('show-tablet', 'hidden-mobile')} />babies and become adults 30 days after Reveal to live and explore the NovatarCity.</> : 'The NovatarCity is located in WebScapes - the world between the Blockchain and real life. It is meant to be the home for your new identities - the Novatars.'}
						</p>
					</div>
					<Button
						onClick={() => scrollIntoView('novacity-block2-section')}
						size="medium"
						fontSize="small"
						elevation={false}
						width={145}
						height={64}
						id={'EXPLORE'}
					>
						Explore
					</Button>
					{!!isPresaleDateNotExpired &&
						<div className={style.timerWrap} onClick={() => viewportScrollTo('avatar-reservation', 'smooth')}>
							<Timer
								title={''}
								deadlineDate={presaleDate}
								theme="darkBobble"
								isReminderVisible={false}
								noBackground
								compact
							/>
						</div>
					}
				</div>
			</ConstrainedBox>
		</section>
	);
});
