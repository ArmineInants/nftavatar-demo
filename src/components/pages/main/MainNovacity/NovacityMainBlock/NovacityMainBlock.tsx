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
import { formatDate } from 'utils/formatDate';

export const NovacityMainBlock: React.FC = observer(() => {
	const { scrollIntoView } = controller.home.appearingNovacity;
	const { isPublicsaleDateNotExpired, publicsaleDate } = controller.home;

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
					{isPublicsaleDateNotExpired ? (
						<>
							<Button
								onClick={() => viewportScrollTo('avatar-reservation', 'smooth')}
								size="medium"
								fontSize="small"
								elevation={false}
								width={145}
								height={64}
								id={'EXPLORE'}
								classNames={[style.exploreBtn]}
							>
								Explore
							</Button>
							<div className={style.timerWrap} onClick={() => viewportScrollTo('avatar-reservation', 'smooth')}>
								<Timer
									title={''}
									deadlineDate={publicsaleDate}
									theme="darkBobble"
									isReminderVisible={false}
									noBackground
									compact
								/>
							</div>
						</>
					) : (
						<div className={style.mintBlock} onClick={() => viewportScrollTo('avatar-reservation', 'smooth')}>
							<div>
								<div className={style.mintBlockTitle}>
									Mint is
									<div className={style.circle} />
									<div className={style.live}>
										live
									</div>
									<span className={style.dateBtn}>{formatDate(controller.home.publicsaleDate, 'MMMM d')}</span>
								</div>
							<div className={style.mintBtnWrap}>
								<Button
									classNames={[style.mintBtn]}
									onClick={() => viewportScrollTo('avatar-reservation', 'smooth')}
									buttonType="pink"
									width={135}
									height={48}
								>
									Mint now
								</Button>
							</div>
							</div>
						</div>
					)}
				</div>
			</ConstrainedBox>
		</section>
	);
});
