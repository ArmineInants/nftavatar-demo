import React, { useState } from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/Gens/Gens.module.scss';

import avatar from './components/Avatar.png';
import avatarMob from './components/Avatar-mob.png';
// import left from './components/bracket-left.svg';
// import right from './components/bracket-right.svg';
import line1 from './components/line-1.svg';
import line2 from './components/line-2.svg';
import line3 from './components/line-3.svg';
import line4 from './components/line-4.svg';
import line5 from './components/line-5.svg';
import line6 from './components/line-6.svg';
import line7 from './components/line-7.svg';
import line8 from './components/line-8.svg';
import line9 from './components/line-9.svg';
import line10 from './components/line-10.svg';
import line11 from './components/line-11.svg';
import line12 from './components/line-12.svg';
import line13 from './components/line-13.svg';
import line14 from './components/line-14.svg';

import lineTablet1 from './components/tablet/line-1.svg';
import lineTablet2 from './components/tablet/line-2.svg';
import lineTablet3 from './components/tablet/line-3.svg';
import lineTablet4 from './components/tablet/line-4.svg';
import lineTablet5 from './components/tablet/line-5.svg';
import lineTablet6 from './components/tablet/line-6.svg';
import lineTablet7 from './components/tablet/line-7.svg';
import lineTablet8 from './components/tablet/line-8.svg';
import lineTablet9 from './components/tablet/line-9.svg';
import lineTablet10 from './components/tablet/line-10.svg';
import lineTablet11 from './components/tablet/line-11.svg';
import lineTablet12 from './components/tablet/line-12.svg';
import lineTablet13 from './components/tablet/line-13.svg';
import lineTablet14 from './components/tablet/line-14.svg';

import lineMob1 from './components/mobile/1.svg';
import lineMob2 from './components/mobile/2.svg';
import lineMob3 from './components/mobile/3.svg';
import lineMob4 from './components/mobile/4.svg';
import lineMob5 from './components/mobile/5.svg';
import lineMob6 from './components/mobile/6.svg';
import lineMob7 from './components/mobile/7.svg';
import lineMob8 from './components/mobile/8.svg';
import lineMob9 from './components/mobile/9.svg';
import lineMob10 from './components/mobile/10.svg';
import lineMob11 from './components/mobile/11.svg';
import lineMob12 from './components/mobile/12.svg';
import lineMob13 from './components/mobile/13.svg';
import lineMob14 from './components/mobile/14.svg';

import part1 from './components/parts/part1-min.png';
import part2 from './components/parts/part2-min.png';
import part3 from './components/parts/part3-min.png';
import part4 from './components/parts/part4-min.png';
import part5 from './components/parts/part5-min.png';
import part6 from './components/parts/part6-min.png';
import part7 from './components/parts/part7-min.png';
import part8 from './components/parts/part8-min.png';
import part9 from './components/parts/part9-min.png';
import part10 from './components/parts/part10-min.png';
import part11 from './components/parts/part11-min.png';
import part12 from './components/parts/part12-min.png';
import part13 from './components/parts/part13-min.png';
import part14 from './components/parts/part14-min.png';
// import numbers from './components/numbers.svg';

// import { ReactComponent as Border } from './components/Border.svg';

// import { langService } from 'services/LangService';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
// import { BlurredFigure } from 'components/common/BlurredFigure/BlurredFigure';
import { isMobileOrTabletWidth, isMobileWidth } from 'utils/responsive';
import { createScrollStopListener } from 'utils/scrollStop';
const gensInfo: any = {
	1: {
		title: 'Gene 1: Hairstyle',
		text: 'Long hair without head unit',
		line: line1,
		lineTablet: lineTablet1,
		lineMob: lineMob1,
		part: part1,
	},
	2: {
		title: 'Gene 2: Eyes and eyebrows',
		text: 'Large cut of the eyes',
		line: line2,
		lineTablet: lineTablet2,
		lineMob: lineMob2,
		part: part2,
	},
	3: {
		title: 'Gene 3: Color of Eyes',
		text: 'Brown eyes',
		line: line3,
		lineTablet: lineTablet3,
		lineMob: lineMob3,
		part: part3,
	},
	4: {
		title: 'Gene 4: nose',
		text: 'Pontic nose',
		line: line4,
		lineTablet: lineTablet4,
		lineMob: lineMob4,
		part: part4,
	},
	5: {
		title: 'Gene 5: Mouth',
		text: 'Full lips',
		line: line5,
		lineTablet: lineTablet5,
		lineMob: lineMob5,
		part: part5,
	},
	6: {
		title: 'Gene 6: Head shape',
		text: 'Oval head shape',
		line: line6,
		lineTablet: lineTablet6,
		lineMob: lineMob6,
		part: part6,
	},
	7: {
		title: 'Gene 7: Stubble and beard',
		text: 'No beard or stubble',
		line: line7,
		lineTablet: lineTablet7,
		lineMob: lineMob7,
		part: part7,
	},
	8: {
		title: 'Gene 8: Color of the skin',
		text: 'Bronze skin',
		line: line8,
		lineTablet: lineTablet8,
		lineMob: lineMob8,
		part: part8,
	},
	9: {
		title: 'Gene 9: Profession',
		text: 'Developer',
		line: line9,
		lineTablet: lineTablet9,
		lineMob: lineMob9,
		part: part9,
	},
	10: {
		title: 'Gene 10: Clothing',
		text: 'Quantum suit',
		line: line10,
		lineTablet: lineTablet10,
		lineMob: lineMob10,
		part: part10,
	},
	11: {
		title: 'Gene 11: Attribute',
		text: 'Augmented Reality',
		line: line11,
		lineTablet: lineTablet11,
		lineMob: lineMob11,
		part: part11,
	},
	12: {
		title: 'Gene 12: Eyebrow and hair color',
		text: 'Gray hair and black eyebrows',
		line: line12,
		lineTablet: lineTablet12,
		lineMob: lineMob12,
		part: part12,
	},
	13: {
		title: 'Gene 13: Mutation',
		text: 'Heterosexual',
		line: line13,
		lineTablet: lineTablet13,
		lineMob: lineMob13,
		part: part13,
	},
	14: {
		title: 'Gene 14: gender',
		text: 'Female',
		line: line14,
		lineTablet: lineTablet14,
		lineMob: lineMob14,
		part: part14,
	},
};

const mobileBlockWidth = 255;
const mobileGap = 24;

export const Gens: React.FC = () => {
	const containerRef: any = React.useRef();
	const [activeGen, setActiveGen] = useState(1);

	React.useEffect(() => {
		const destroyListener = createScrollStopListener(
			containerRef?.current,
			() => {
				const target = containerRef?.current;
				const blockToBeActive = Math.ceil(
					target.scrollLeft / (mobileBlockWidth + mobileGap)
				);

				if (blockToBeActive === 14) {
					target.scrollTo({
						left: (mobileBlockWidth + mobileGap) * (blockToBeActive - 1) - 1,
						behavior: 'smooth',
					});
					setActiveGen(blockToBeActive);
				} else {
					target.scrollTo({
						left: (mobileBlockWidth + mobileGap) * blockToBeActive - 1,
						behavior: 'smooth',
					});
					setActiveGen(blockToBeActive + 1);
				}
			},
			500
		);
		return () => destroyListener(); // when App component is unmounted
	}, []);

	const onScrollStart = (e: any) => {
		const target = e.currentTarget || e.target;
		if (target.scrollLeft !== 0) {
			setActiveGen(0);
		}
	};

	const makeActive = (e: any) => {
		const target = e.currentTarget || e.target;
		const wrapper = document.getElementById('genesScrollWrap');
		if (!wrapper) return;
		const blockToBeActive = Number(target.id);
		wrapper.scrollTo({
			left: (mobileBlockWidth + mobileGap) * (blockToBeActive - 1) - 1,
			behavior: 'smooth',
		});
		setActiveGen(blockToBeActive);
	};

	return (
		<section className={style.section} id={'genes'}>
			{!isMobileWidth() ? (
				<ConstrainedBox boxClass={style.box}>
					<div className={style.wrapper} id={'genes-wrapper'}>
						{/* <BlurredFigure className={style.eclipse} figure="ellipse" /> */}
						<h1 className={cx(style.title, 'headline-semi-large-font')}>
							Large number of genes
						</h1>
						<div className={style.content}>
							<>
								<div className={style.genBlockTop}>
									<div className={style.genBlockLeft} id={'gens-left'}>
										{Object.keys(gensInfo)
											.slice(8)
											.map((genId: any) => (
												<div
													key={genId}
													className={cx(
														style.genBlockOuter,
														style[`outer-block${genId}`]
													)}
												>
													<div
														className={cx(
															style.genBlock,
															style[`block${genId}`]
														)}
													>
														{/* <img src={left} alt={''} /> */}
														<img
															className={style.miniImg}
															src={gensInfo[genId].part}
															alt={''}
														/>
														<div className={style.textBlock}>
															<p className={style.boxTitle}>
																{gensInfo[genId].title}
															</p>
															<p className={style.boxDescription}>
																{gensInfo[genId].text}
															</p>
														</div>
														{/* <img src={right} alt={''} /> */}
													</div>
													<img
														className={cx(
															style.line,
															style[`line${genId}`]
														)}
														src={
															isMobileOrTabletWidth()
																? gensInfo[genId].lineTablet
																: gensInfo[genId].line
														}
														alt={''}
													/>
												</div>
											))}
									</div>
									<picture>
										{/* <source srcSet={avatar} media="(min-width: 768px)" /> */}
										<img src={avatar} alt="gens" loading={'lazy'} />
										{/* <Border className={style.border} /> */}
										{/* {isMobileWidth() && <img className={style.numbers} src={numbers} alt={''} />} */}
									</picture>
									<div className={style.genBlockRight} id={'gens-right'}>
										{Object.keys(gensInfo)
											.slice(0, 6)
											.map((genId: any) => (
												<div
													key={genId}
													className={cx(
														style.genBlockOuter,
														style[`outer-block${genId}`]
													)}
												>
													<img
														className={cx(
															style.line,
															style[`line${genId}`]
														)}
														src={
															isMobileOrTabletWidth()
																? gensInfo[genId].lineTablet
																: gensInfo[genId].line
														}
														alt={''}
													/>
													<div
														className={cx(
															style.genBlock,
															style[`block${genId}`]
														)}
													>
														{/* <img src={left} alt={''} /> */}
														<img
															className={style.miniImg}
															src={gensInfo[genId].part}
															alt={''}
														/>
														<div className={style.textBlock}>
															<p className={style.boxTitle}>
																{gensInfo[genId].title}
															</p>
															<p className={style.boxDescription}>
																{gensInfo[genId].text}
															</p>
														</div>
														{/* <img src={right} alt={''} /> */}
													</div>
												</div>
											))}
									</div>
								</div>
								<div className={style.genBlockBottom} id={'gens-bottom'}>
									{Object.keys(gensInfo)
										.slice(6, 8)
										.map((genId: any) => (
											<div
												key={genId}
												className={cx(
													style.genBlockOuter,
													style[`outer-block${genId}`]
												)}
											>
												<div
													className={cx(
														style.genBlock,
														style[`block${genId}`]
													)}
												>
													{/* <img src={left} alt={''} /> */}
													<img
														className={style.miniImg}
														src={gensInfo[genId].part}
														alt={''}
													/>
													<div className={style.textBlock}>
														<p className={style.boxTitle}>
															{gensInfo[genId].title}
														</p>
														<p className={style.boxDescription}>
															{gensInfo[genId].text}
														</p>
													</div>
													{/* <img src={right} alt={''} /> */}
												</div>
												<img
													className={cx(
														style.line,
														style[`line${genId}`]
													)}
													src={
														isMobileOrTabletWidth()
															? gensInfo[genId].lineTablet
															: gensInfo[genId].line
													}
													alt={''}
												/>
											</div>
										))}
								</div>
							</>
						</div>
					</div>
				</ConstrainedBox>
			) : (
				<>
					<ConstrainedBox boxClass={style.box}>
						<div className={style.wrapper} id={'genes-wrapper'}>
							{/* <BlurredFigure className={style.eclipse} figure="ellipse" /> */}
							<h1 className={cx(style.title, 'headline-semi-large-font')}>
								Large number of genes
							</h1>
							<div className={style.content}>
								<picture>
									<source srcSet={avatarMob} media="(max-width: 767px)" />
									<img src={avatarMob} alt="gens" loading={'lazy'} />
									{/* <Border className={style.border} /> */}
									{/* {isMobileWidth() && <img className={style.numbers} src={numbers} alt={''} />} */}
								</picture>
							</div>
						</div>
					</ConstrainedBox>
					<div
						className={style.scrollWrapper}
						onTouchMove={onScrollStart}
						id={'genesScrollWrap'}
						ref={containerRef}
					>
						<ConstrainedBox boxClass={style.box}>
							<div className={style.genBlocks} style={{ gridGap: `${mobileGap}px` }}>
								{Object.keys(gensInfo).map((genId: any) => (
									<div
										key={genId}
										className={cx(
											style['genBlockOuter-mob'],
											Number(activeGen) === Number(genId) && style.active
										)}
										id={genId}
										onClick={makeActive}
									>
										<img
											className={cx(style.lineMob, style[`lineMob${genId}`])}
											src={gensInfo[genId].lineMob}
											alt={''}
										/>
										<div
											className={cx(style.genBlock, style[`block${genId}`])}
											style={{ width: `${mobileBlockWidth}px` }}
										>
											<img
												className={style.miniImg}
												src={gensInfo[genId].part}
												alt={''}
											/>
											<div className={style.textBlock}>
												<p className={style.boxTitle}>
													{gensInfo[genId].title}
												</p>
												<p className={style.boxDescription}>
													{gensInfo[genId].text}
												</p>
											</div>
											{/* <img src={right} alt={''} /> */}
										</div>
									</div>
								))}
							</div>
						</ConstrainedBox>
					</div>
				</>
			)}
		</section>
	);
};
