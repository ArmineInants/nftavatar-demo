import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/Twitter/Twitter.module.scss';

import block from './components/Border.svg';
import blockTablet from './components/Border-tablet.svg';
import blockMob from './components/Border-mob.svg';
import twitterImg from './components/twitter_logo.png';
// import eclipse from 'static/images/MainPage/pre-sale-eclipse/eclipse-round.svg';

// import { ReactComponent as TwitterIoon } from 'static/icons/Socials/dark/twitter.svg';

// import { langService } from 'services/LangService';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
// import { langService } from 'services/LangService';
import { observer } from 'mobx-react-lite';
import { Timer } from '../MainScreen/Timer/Timer';
import { PRESALE_DATE } from 'constants/constants';
import { Button } from 'components/common/buttons/Button/Button';
import { controller } from 'controllers/RootController';

export const Twitter: React.FC = observer(() => {
	const { openTwitterModal } = controller.home;

	return (
		<section className={style.section} id={'avatar-reservation'}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.wrapper}>
					<div className={style.titleBlock}>
						<h1 className={cx(style.title)}>
							<img
								src={twitterImg}
								alt="Twitter"
								className={style.twitterLogo}
								width={70}
								height={58}
							/>
							Novatar NFT as a Twitter Profile Pic
						</h1>
						<p className={cx('body-font-20', style.description)}>
							Twitter recently announced about its new features - Twitter Blue, which
							helps to set your NFT as a profile picture. Use your Novatar as a
							profile pic on Twitter. Get your unique virtual Identity for social
							networks!
						</p>
						<div className={style.buttonWrapper}>
							<Button
								// buttonType="void"
								size="small"
								disabled={false}
								onClick={openTwitterModal}
								isLoading={false}
								widht={168}
								height={48}
							>
								How it looks
							</Button>
						</div>
					</div>
					<div className={style.content}>
						<picture>
							<source srcSet={blockMob} media="(max-width: 767px)" />
							<source srcSet={blockTablet} media="(max-width: 1279px)" />
							<img
								src={block}
								alt="Novatar"
								className={style.avatarBox}
								loading={'lazy'}
							/>
						</picture>
						<div className={style.center}>
							<h1 className={cx(style.title, 'headline-large-font')}> </h1>
							<div className={style.stageText}>
								<span className={style.pink}>Pre sale</span>
							</div>
							<div className={style.description}>10 000</div>
							<div className={style.stageText}>
								<span className={style.purple}>out of 25 000</span>
							</div>
							<p className={cx(style.novatarsLeft)}>Novatars</p>
							<div className={style.timer}>
								<Timer
									title={''}
									deadlineDate={PRESALE_DATE}
									theme={'bobble'}
									// onClick={() => ''}
									isReminderVisible={false}
								/>
							</div>
						</div>
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
});
