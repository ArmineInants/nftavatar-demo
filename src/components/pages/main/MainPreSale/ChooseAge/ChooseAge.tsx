import React, { createRef, useState } from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/ChooseAge/ChooseAge.module.scss';
import iconArrowLeft from './components/icon-left.svg';
import adult from './components/adult.png';
import child from './components/child.png';
import { ReactComponent as CommentLineRight } from './components/commentLine-right.svg';
import { ReactComponent as CommentLineRightMob } from './components/commentLine-right-mob.svg';
import useImage from 'hooks/useImage';
// import { ReactComponent as CommentLineAvatar } from './components/commentLine-avatar.svg';
// import { ReactComponent as Comment } from './components/Comment.svg';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { isMobileOrTablet, isMobileWidth } from 'utils/responsive';
import commentBlock from './components/comment-block.svg';
import commentBlockMob from './components/comment-block-mob.svg';
import { clearAllBodyScrollLocks, disableBodyScroll } from 'body-scroll-lock';

export const ChooseAge: React.FC = () => {
	const [leftWidth, setLeftWidth] = useState(50);
	const [isClicked, setIsClicked] = useState(false);
	const sliderImageFirst = useImage<HTMLDivElement>(child);
	const sliderImageSecond = useImage<HTMLDivElement>(adult);
	const sliderBox = document.getElementById('slider-box');
	const contentRef = createRef<HTMLDivElement>();
	let rect: any = {};
	if (sliderBox) {
		rect = sliderBox.getBoundingClientRect();
	}

	const onSlideStart = () => {
		setIsClicked(true);
		if (isMobileOrTablet()) {
			disableBodyScroll(contentRef.current as any);
		}
	};

	const slideOver = (event: any) => {
		if (!isClicked) return false;
		const e = isMobileOrTablet() && event?.touches ? event?.touches[0] : event;
		if (!e) {
			return false;
		}
		const leftWidth = ((e.pageX - rect.x) * 100) / rect.width;
		if (e.pageX - rect.x < 20 || e.pageX - rect.x > rect.width - 20) {
			return;
		}
		setLeftWidth(leftWidth);
	};

	const drop = () => {
		setIsClicked(false);
		clearAllBodyScrollLocks();
	};
	return (
		<section
			className={style.section}
			onMouseMove={slideOver}
			onTouchMove={slideOver}
			onClick={drop}
			onTouchEnd={drop}
		>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.wrapper}>
					<div className={style.blockBorders} />
					<div className={style.blockLeft} ref={contentRef}>
						<div
							className={cx(style.sliderBox, 'img-comp-container')}
							id={'slider-box'}
							// onMouseMove={slideOver}
							// onTouchMove={slideOver}
							// onClick={drop}
							// onTouchEnd={drop}
						>
							<div
								className={cx(style.sliderBoxWrap)}

								// id={'slider-box'}
							/>
							<div
								className={cx(style.sliderImg1, 'img-comp-img')}
								style={{ width: `calc(${leftWidth}%)` }}
								ref={sliderImageFirst}
							></div>
							<div className={style.slideLineWrap}>
								<div
									className={cx(
										style.slideZone,
										!!isClicked && style.notAnimated
									)}
									onMouseDown={onSlideStart}
									onTouchStart={onSlideStart}
									draggable={false}
								>
									{/* {!isClicked && ( */}
									<div className={style.commentBlock}>
										{/* <CommentLineAvatar className={style.commentLine} />
											<div className={style.commentBox}>
												<div className={style.commentTextBox}>
													<Comment />
												</div>
											</div> */}
										<picture>
											<source
												srcSet={commentBlockMob}
												media="(max-width: 767px)"
											/>
											{/* <source srcSet={blockTab} media="(max-width: 1279px)" /> */}
											<img
												src={commentBlock}
												alt="woman Novatar"
												className={style.avatar}
												loading={'lazy'}
											/>
										</picture>
									</div>
									{/* )} */}
									<img
										src={iconArrowLeft}
										className={cx(
											style.arrowLeft,
											!!isClicked && style.notAnimated
										)}
										alt={''}
										draggable={false}
									/>
									<div className={style.slideLine}></div>
									<div className={style.blueLine}></div>
									<img
										src={iconArrowLeft}
										className={cx(
											style.arrowRight,
											!!isClicked && style.notAnimated
										)}
										alt={''}
									/>
								</div>
							</div>
							<div
								className={cx(style.sliderImg2, 'img-comp-img', 'img-comp-overlay')}
								style={{ width: `calc(100% - ${leftWidth}% - 0.5px)` }}
								ref={sliderImageSecond}
							></div>
						</div>
					</div>
					<div className={style.blockRight}>
						<div>
							<h1 className={cx(style.title, 'headline-semi-large-font')}>
								CHOOSE YOUR AVATAR’S AGE
							</h1>
							<p className={'body-font-18'}>
								30 days after minting your Novatar, make a decision: age it into an
								adult or leave as a baby.
							</p>
						</div>
						<div className={cx(style.commentWrapper)}>
							<span className={'headline-medium-font'}>25,000 Novatars</span>
							<div className={style.commentBlock}>
								{isMobileWidth() ? (
									<CommentLineRightMob className={style.commentLine} />
								) : (
									<CommentLineRight className={style.commentLine} />
								)}
								<div className={style.commentBox}>
									<div className={style.commentTextBox}>
										<div className={style.commentTitle}>unique</div>
										<div className={style.commentText}>
											All Avatars are AI generated
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
};
