import React, { useState } from 'react';
import cx from 'classnames';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import style from 'components/pages/main/MainPreSale/MainScreen/MainScreen.module.scss';
import avatars from 'static/images/MainPage/evolution2.png';
import { Button } from 'components/common/buttons/Button/Button';
import { observer } from 'mobx-react-lite';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { ReactComponent as ArrowIcon } from 'static/icons/ArrowRight.svg';
import { map, range } from 'lodash';
import { mainVideoPath } from 'constants/static';
import { controller } from 'controllers/RootController';
import { Timer } from './Timer/Timer';
import { viewportScrollTo } from 'utils/viewport';
import { PRESALE_DATE } from 'constants/constants';
import { Socials, socialTypes } from 'components/common/Socials/Socials';

const imagesList = {
	1: '',
	2: avatars,
};

export const MainScreen: React.FC = observer(() => {
	const [currentImage, setCurrentImage] = useState(1);
	// const { openVideoModal } = controller.home.video;
	const onTimerClickHandler = () => {
		viewportScrollTo('presale-stages');
	};

	const { isPresaleDateNotExpired } = controller.home;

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
								NFT avatars that
							</span>
							<span>grow up</span>
						</h1>
						<p className={'body-font-20'}>
							A limited collection of NFT avatars which can age from a baby to an
							adult.
						</p>
						<div className={style.priceBlock}>
							for an avatar:<span>0.1 ETH</span>
						</div>
						<div className={style.buttonWrapper}>
							<Button
								// buttonType="void"
								size="small"
								disabled={false}
								onClick={() => viewportScrollTo('avatar-reservation')}
								isLoading={false}
								widht={264}
								height={64}
								brackets
							>
								Join pre-sale
							</Button>
							<Socials
								listClass={style.socialLinks}
								theme="bordered"
								iconsList={[socialTypes.twitter, socialTypes.discord]}
							/>
						</div>
					</div>
					<div>
						<div className={style.avatarsContainer}>
							<video
								autoPlay
								muted={true}
								loop
								controls={false}
								preload="none"
								poster="https://pin.it/5fZHwwX"
								playsInline
								style={{ display: currentImage === 1 ? 'block' : 'none' }}
								// disablePictureInPicture
							>
								<source src={mainVideoPath + '#t=0.1'} type="video/mp4" />
							</video>
							<img
								src={(imagesList as any)[currentImage] as string}
								className={style.avatarWrapper}
								alt="baby and woman Novatars"
								style={{ display: currentImage === 2 ? 'block' : 'none' }}
								loading={'lazy'}
							/>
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
				{!!isPresaleDateNotExpired && (
					<div className={style.timer}>
						<Timer
							title={
								<>
									Pre-sale starts on<span>February 27, 2:00 PM EST</span>
								</>
							}
							deadlineDate={PRESALE_DATE}
							theme={'default'}
							onClick={onTimerClickHandler}
							isReminderVisible={false}
						/>
						<div className={style.wishlistBtn}>
							<Button
								// buttonType="void"
								size="small"
								disabled={false}
								onClick={() => viewportScrollTo('wishlist-block')}
								isLoading={false}
								widht={216}
								height={48}
							>
								subscribe to wishlist
							</Button>
						</div>
					</div>
				)}
			</div>
		</section>
	);
});
