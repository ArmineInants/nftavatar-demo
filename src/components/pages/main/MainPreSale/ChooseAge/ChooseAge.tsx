import React, { useState } from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/ChooseAge/ChooseAge.module.scss';

// import block from './components/Box.svg';
// import blockTablet from './components/Box-tablet.svg';
// import blockMob from './components/Box-mob.svg';

// import blockAvatar from './components/avatarBox.svg';
// import blockAvatarTablet from './components/avatarBox-tablet.svg';
// import blockAvatarMob from './components/avatarBox-mob.svg';
// import { ReactComponent as Discord } from 'static/icons/Socials/white/discord.svg';
// import { ReactComponent as Twitter } from 'static/icons/Socials/white/twitter.svg';
// import child from './components/child.png';
// import adult from './components/adult.png';
// import { ReactComponent as Box } from 'static/images/Box.svg';
// import { ReactComponent as Box } from './components/Block.svg';
// import box from 'static/images/Box.svg';

// import { ReactComponent as BraketLeft } from './components/bracket-left.svg';
// import { ReactComponent as BraketRight } from './components/bracket-right.svg';
// import left from './components/bracket-left.svg';
// import right from './components/bracket-right.svg';
// import leftBracket from './components/bracket-left-avatar.svg';
// import rightBracket from './components/bracket-right-avatar.svg';
import iconArrowLeft from './components/icon-left.svg';
import { ReactComponent as CommentLineRight } from './components/commentLine-right.svg';
import { ReactComponent as CommentLineRightMob } from './components/commentLine-right-mob.svg';
import { ReactComponent as CommentLineAvatar } from './components/commentLine-avatar.svg';
import { ReactComponent as Comment } from './components/Comment.svg';

// import { langService } from 'services/LangService';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { isMobileOrTablet, isMobileWidth } from 'utils/responsive';
// import { Button } from 'components/common/buttons/Button/Button';
// import { isMobileWidth } from 'utils/responsive';
// import { DISCORD_LINK, TWITTER_LINK } from 'constants/socials';

export const ChooseAge: React.FC = () => {
	const [leftWidth, setLeftWidth] = useState(50);
	const [isClicked, setIsClicked] = useState(false);
	const sliderBox = document.getElementById('slider-box');
	let rect: any = {};
	if (sliderBox) {
		rect = sliderBox.getBoundingClientRect();
	}
	const onSlideStart = () => {
		setIsClicked(true);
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
	};
	return (
		<section className={style.section}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.wrapper}>
					<div className={style.blockBorders} />
					{/* <picture className={style.blockBorders}>
						<source srcSet={blockMob} media="(max-width: 767px)" />
						<source srcSet={blockTablet} media="(max-width: 1279px)" />
						<img src={block} alt="" className={style.avatarBox} />
					</picture> */}
					{/* <div className={style.content}> */}
					{/* <picture>
							<source srcSet={blockMob} media="(max-width: 767px)" />
							<source srcSet={blockTablet} media="(max-width: 1279px)" />
							<img src={block} alt="reservation" className={style.avatarBox} loading={'lazy'} />
						</picture> */}
					{/* <img className={style.wrapBox} src={box} alt={''} /> */}
					{/* <div className={style.blockLeft}>
							<picture>
								<source srcSet={avatar} media="(min-width: 768px)" />
								<img src={avatar} alt="reservation" className={style.avatar} />
							</picture>
						</div> */}
					<div className={style.blockLeft}>
						{/* <picture className={style.avatarBorders}>
								<source srcSet={blockAvatarMob} media="(max-width: 767px)" />
								<source srcSet={blockAvatarTablet} media="(max-width: 1279px)" />
								<img src={blockAvatar} alt="" className={style.avatarBox} />
							</picture> */}

						{/* <div className="togglepic" onMouseMove={onSlide}>
								<div className="tgp1" id={'tgp1'}><img src={child} alt={''} /></div>
								<div className="tgp2"><img src={adult} alt={''} /></div>
							</div> */}
						<div
							className={cx(style.sliderBox, 'img-comp-container')}
							id={'slider-box'}
							onMouseMove={slideOver}
							onTouchMove={slideOver}
							onClick={drop}
						>
							<div
								className={cx(style.sliderImg1, 'img-comp-img')}
								style={{ width: `calc(${leftWidth}%)` }}
							>
								{/* <img src={child} /> */}
							</div>
							<div className={style.slideLineWrap}>
								{!isClicked && (
									<div className={style.commentBlock}>
										<CommentLineAvatar className={style.commentLine} />
										<div className={style.commentBox}>
											{/* <BraketLeft /> */}
											{/* <img src={leftBracket} alt={''} /> */}
											<div className={style.commentTextBox}>
												<Comment />
												{/* <div className={style.commentTitle}>slide to reveal</div>
															<div className={style.commentText}>Slide to see how a Novatar ages</div> */}
											</div>
											{/* <img src={rightBracket} alt={''} /> */}
											{/* <BraketRight /> */}
										</div>
									</div>
								)}
								<div
									className={cx(
										style.slideZone,
										!!isClicked && style.notAnimated
									)}
									onMouseDown={onSlideStart}
									onTouchStart={onSlideStart}
									draggable={false}
								>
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
							>
								{/* <img src={adult} /> */}
							</div>
						</div>
					</div>
					<div className={style.blockRight}>
						<div>
							<h1 className={cx(style.title, 'headline-semi-large-font')}>
								CHOOSE YOUR AVATAR’S AGE
							</h1>
							<p className={'body-font-18'}>
								30 days after minting your Novatar, make a choice to age it into a
								mature adult or leave as a cute baby.
							</p>
						</div>
						<div className={cx(style.commentWrapper)}>
							<span className={'headline-medium-font'}>25,000 Novatar</span>
							<div className={style.commentBlock}>
								{isMobileWidth() ? (
									<CommentLineRightMob className={style.commentLine} />
								) : (
									<CommentLineRight className={style.commentLine} />
								)}
								<div className={style.commentBox}>
									{/* <BraketLeft /> */}
									{/* <img src={left} alt={''} /> */}
									<div className={style.commentTextBox}>
										<div className={style.commentTitle}>unique</div>
										<div className={style.commentText}>
											All Avatars are AI generated
										</div>
									</div>
									{/* <img src={right} alt={''} /> */}
									{/* <BraketRight /> */}
								</div>
							</div>
						</div>
					</div>
					{/* </div> */}
				</div>
			</ConstrainedBox>
		</section>
	);
};

// function initComparisons() {
// 	const x = document.getElementsByClassName("img-comp-overlay");
// 	let i;
// 	/* Find all elements with an "overlay" class: */
// 	// x = document.getElementsByClassName("img-comp-overlay");
// 	for (i = 0; i < x.length; i++) {
// 	  /* Once for each "overlay" element:
// 	  pass the "overlay" element as a parameter when executing the compareImages function: */
// 	  compareImages(x[i]);
// 	}
// 	function compareImages(img: any) {
// 	  const slider = document.createElement("DIV");
// 	//   let img;
// 	  let clicked = 0;
// 	  const w = img.offsetWidth;
// 	  const h = img.offsetHeight;
// 	  /* Get the width and height of the img element */
// 	//   w = img.offsetWidth;
// 	//   h = img.offsetHeight;
// 	  /* Set the width of the img element to 50%: */
// 	  img.style.width = (w / 2) + "px";
// 	  /* Create slider: */
// 	//   slider = document.createElement("DIV");
// 	  slider.setAttribute("class", "img-comp-slider");
// 	  /* Insert slider */
// 	  img.parentElement.insertBefore(slider, img);
// 	  /* Position the slider in the middle: */
// 	  slider.style.top = (h / 2) - (slider.offsetHeight / 2) + "px";
// 	  slider.style.left = (w / 2) - (slider.offsetWidth / 2) + "px";
// 	  /* Execute a function when the mouse button is pressed: */
// 	  slider.addEventListener("mousedown", slideReady);
// 	  /* And another function when the mouse button is released: */
// 	  window.addEventListener("mouseup", slideFinish);
// 	  /* Or touched (for touch screens: */
// 	  slider.addEventListener("touchstart", slideReady);
// 	   /* And released (for touch screens: */
// 	  window.addEventListener("touchend", slideFinish);
// 	  function slideReady(e: any) {
// 		/* Prevent any other actions that may occur when moving over the image: */
// 		e.preventDefault();
// 		/* The slider is now clicked and ready to move: */
// 		clicked = 1;
// 		/* Execute a function when the slider is moved: */
// 		window.addEventListener("mousemove", slideMove);
// 		window.addEventListener("touchmove", slideMove);
// 	  }
// 	  function slideFinish() {
// 		/* The slider is no longer clicked: */
// 		clicked = 0;
// 	  }
// 	  function slideMove(e: any) {
// 		let pos;
// 		/* If the slider is no longer clicked, exit this function: */
// 		if (clicked == 0) return false;
// 		/* Get the cursor's x position: */
// 		pos = getCursorPos(e)
// 		/* Prevent the slider from being positioned outside the image: */
// 		if (pos < 0) pos = 0;
// 		if (pos > w) pos = w;
// 		/* Execute a function that will resize the overlay image according to the cursor: */
// 		slide(pos);
// 	  }
//   function getCursorPos(e: any) {
// 	const a  = img.getBoundingClientRect();
// 	// let x = 0;
// 	e = (e.changedTouches) ? e.changedTouches[0] : e;
// 	/* Get the x positions of the image: */
// 	// a = img.getBoundingClientRect();
// 	/* Calculate the cursor's x coordinate, relative to the image: */
// 	let x = e.pageX - a.left;
// 	/* Consider any page scrolling: */
// 	x = x - window.pageXOffset;
// 	return x;
//   }
// 	  function slide(x: any) {
// 		/* Resize the image: */
// 		img.style.width = x + "px";
// 		/* Position the slider: */
// 		slider.style.left = img.offsetWidth - (slider.offsetWidth / 2) + "px";
// 	  }
// 	}
//   }
