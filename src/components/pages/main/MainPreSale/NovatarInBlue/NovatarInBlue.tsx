import React from 'react';
// import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/NovatarInBlue/NovatarInBlue.module.scss';

import blue from './components/blue.png';
// import times from './components/times.png';
// import timesMob from './components/times-mob.png';
// import timesTablet from './components/times-tablet.png';
// import blockMobile from './components/white-block-mobile.png';
// import eclipse from 'static/images/MainPage/pre-sale-eclipse/eclipse-round.svg';

// import { langService } from 'services/LangService';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { Logo } from 'components/common/Logo/Logo';
import { Button } from 'components/common/buttons/Button/Button';
import { controller } from 'controllers/RootController';
import { ReactComponent as ClickText } from './components/clickText.svg';
import { ReactComponent as ClickBtn } from './components/clickBtn.svg';
// import { timesVideoPoster } from 'constants/static';

export const NovatarInBlue: React.FC = () => {
	const { openTwitterModal } = controller.home;
	const { openVideoModal } = controller.home.video;
	return (
		<section className={style.upperSection}>
			<section className={style.section}>
				<ConstrainedBox boxClass={style.box}>
					{/* <img src={eclipse} alt={''} className={style.eclipse} /> */}
					<div className={style.wrapper}>
						<div className={style.leftBlock}>
							<div className={style.logoWrap}>
								<Logo className={style.logoOuther} />
								<div className={style.blueWrap}>
									<span>in</span>
									<img className={style.blue} src={blue} alt={'blue'} />
								</div>
							</div>
							<div className={style.buttonWrapper}>
								<Button
									// buttonType="void"
									size="small"
									disabled={false}
									onClick={openTwitterModal}
									isLoading={false}
									width={168}
									height={48}
								>
									How it looks
								</Button>
							</div>
						</div>
						<div className={style.rightBlock} />
						{/* <picture className={style.block}>
							<source srcSet={blockMobile} media="(max-width: 767px)" />
							<source srcSet={blockTablet} media="(max-width: 1279px)" />
							<img src={block} alt="reservation" className={style.avatarBox} loading={'lazy'} />
						</picture>
						<h1 className={style.title}>How it works</h1>
						<p>
							When you choose a digital identity for yourself, it’s quite logical, that you need to start from the beginning - find a baby avatar which you think resembles yourself. All the 25K Novatars are newborn babies. All of them are unique, with different facial features and expressions, race, and color. The mechanics on the blockchain work in a way that the owner has a choice to either age its avatar into an adult or leave it as a newborn baby. In case of choosing the baby avatar to mature, it transforms into an adult avatar, keeping some of the genes, which were present at the start and developing new ones as well.
						</p> */}
					</div>
				</ConstrainedBox>
			</section>
			<section className={style.sectionTimes}>
				<ConstrainedBox boxClass={style.box}>
					<div className={style.wrapper}>
						<div className={style.poster} onClick={() => openVideoModal('times')}>
							{/* <picture className={style.timesPicture}>
								<source srcSet={timesMob} media="(max-width: 767px)" />
								<source srcSet={timesTablet} media="(max-width: 1279px)" />
								<img src={times} alt="reservation" className={style.timasImg} loading={'lazy'} />
							</picture> */}
							{/* <video
							id="timesVideo"
							// autoPlay
							muted={true}
							loop
							controls={false}
							preload="none"
							poster={timesVideoPoster}
							playsInline
							// style={{ display: currentImage === 1 ? 'block' : 'none' }}
							// disablePictureInPicture
						>
							<source src={timesVideoPath + '#t=0'} type="video/mp4" />
						</video> */}
							<ClickBtn className={style.clickBtn} />
							<ClickText className={style.clickText} />
							<div className={style.textTimes}>
								NOVATARS on{' '}
								<span className={'accentText'}>
									THE <br className="show-mobile" /> Times square
								</span>
							</div>
						</div>
					</div>
				</ConstrainedBox>
			</section>
		</section>
	);
};
