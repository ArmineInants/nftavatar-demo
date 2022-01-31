import React, { useState } from 'react';
import cx from 'classnames';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import style from 'components/pages/main/MainPreSale/MainScreen/MainScreen.module.scss';
import avatars from 'static/images/MainPage/evolution2.png';
import { Button } from 'components/common/buttons/Button/Button';
import { ReactComponent as DiscordIcon } from 'static/icons/Socials/white/discord.svg';
import { ReactComponent as TwitterIcon } from 'static/icons/Socials/white/twitter.svg';
import { observer } from 'mobx-react-lite';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { DISCORD_LINK, TWITTER_LINK } from 'constants/socials';
import { ReactComponent as ArrowIcon } from 'static/icons/ArrowRight.svg';
import { map, range } from 'lodash';
import { mainVideoPath } from 'constants/static';

const imagesList = {
	1: avatars,
	2: '',
};

export const MainScreen: React.FC = observer(() => {
	const [currentImage, setCurrentImage] = useState(1);

	const slide = (side: 'left' | 'right') => {
		if (side === 'left' && currentImage !== 1) {
			setCurrentImage(currentImage - 1);
		} else if (side === 'right' && currentImage !== Object.keys(imagesList).length) {
			setCurrentImage(currentImage + 1);
		}
	};

	return (
		<section className={style.mainScreen}>
			<div className={style.sectionInner}>
				<ConstrainedBox boxClass={style.box}>
					<div className={style.center}>
						<h1 className={cx(style.title, 'headline-large-font')}>
							<span className={cx(style.subtitle, 'headline-large-font')}>
								baby to adult
							</span>
							<span>EVOLUTION</span>
						</h1>
						<p className={'body-font-20'}>
							A limited collection of 25k NFT avatars which can age from a baby to an
							adult
						</p>
						<div className={style.buttonWrapper}>
							<a
								href={DISCORD_LINK}
								target={'_blank'}
								rel="noreferrer"
								id={'join discord'}
							>
								<Button
									size="small"
									disabled={false}
									onClick={() => ''}
									isLoading={false}
									widht={361}
									height={64}
								>
									<>
										<DiscordIcon className={style.btnIcon} />
										<span>Join OUR discord</span>
									</>
								</Button>
							</a>
						</div>
						<a
							href={TWITTER_LINK}
							target={'_blank'}
							rel="noreferrer"
							className={cx(style.twitterWrapper, 'body-font-16')}
						>
							<Button
								size="small"
								buttonType={'transparent'}
								disabled={false}
								onClick={() => ''}
								isLoading={false}
								widht={361}
								height={64}
								heightToWidth={'thin'}
							>
								<TwitterIcon className={style.btnIcon} />
								<span>Follow us on Twitter</span>
							</Button>
						</a>
					</div>
					<div>
						<div className={style.avatarsContainer}>
							{currentImage === 1 ? (
								<img
									src={(imagesList as any)[currentImage] as string}
									className={style.avatarWrapper}
									alt="baby and woman Novatars"
								/>
							) : (
								<video
									autoPlay
									muted={true}
									loop
									preload="auto"
									poster="https://pin.it/5fZHwwX"
								>
									<source src={mainVideoPath + '#t=0.1'} type="video/mp4" />
								</video>
							)}
						</div>
						<div className={style.navigationWrapper}>
							<div
								className={cx(
									style.navigationButton,
									style.navLeft,
									currentImage > 1 && style.navActive
								)}
								onClick={() => slide('left')}
							>
								<ArrowIcon />
							</div>
							<div className={style.progressBarVisible}>
								<div className={style.progressBar}>
									{map(range(Object.keys(imagesList).length), (i) => {
										return (
											<div
												key={i}
												className={cx(
													style.progressPoint,
													currentImage === i + 1 &&
														style.activeProgressPoint
												)}
											/>
										);
									})}
								</div>
							</div>
							<div
								className={cx(
									style.navigationButton,
									style.navRight,
									currentImage < Object.keys(imagesList).length && style.navActive
								)}
								onClick={() => slide('right')}
							>
								<ArrowIcon />
							</div>
						</div>
					</div>
				</ConstrainedBox>
			</div>
		</section>
	);
});
