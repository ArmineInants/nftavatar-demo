import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/Gens/Gens.module.scss';

import avatar from './components/Avatar.png';
import avatarMob from './components/Avatar-mob.png';
import left from './components/bracket-left.svg';
import right from './components/bracket-right.svg';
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
import lineTablet12 from './components/tablet/line-9.svg';
import lineTablet13 from './components/tablet/line-13.svg';
import lineTablet14 from './components/tablet/line-14.svg';
// import numbers from './components/numbers.svg';

import { ReactComponent as Border } from './components/Border.svg';

// import { langService } from 'services/LangService';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
// import { BlurredFigure } from 'components/common/BlurredFigure/BlurredFigure';
import { isMobileOrTabletWidth, isMobileWidth } from 'utils/responsive';
const gensInfo: any = {
	1: {
		title: 'Gene 1: Hairstyle and headdress',
		text: 'Long hair without head unit',
		line: line1,
		lineTablet: lineTablet1,
	},
	2: {
		title: 'Gene 2: Eyes and eyebrows',
		text: 'Large cut of the eyes',
		line: line2,
		lineTablet: lineTablet2,
	},
	3: {
		title: 'Gene 3: Color of Eyes',
		text: 'Brown eyes',
		line: line3,
		lineTablet: lineTablet3,
	},
	4: {
		title: 'Gene 4: nose',
		text: 'Pontic nose',
		line: line4,
		lineTablet: lineTablet4,
	},
	5: {
		title: 'Gene 5: Mouth',
		text: 'Full lips',
		line: line5,
		lineTablet: lineTablet5,
	},
	6: {
		title: 'Gene 6: Head shape',
		text: 'Oval head shape',
		line: line6,
		lineTablet: lineTablet6,
	},
	7: {
		title: 'Gene 7: Stubble and beard',
		text: 'No beard or stubble',
		line: line7,
		lineTablet: lineTablet7,
	},
	8: {
		title: 'Gene 8: Color of the skin',
		text: 'Bronze skin',
		line: line8,
		lineTablet: lineTablet8,
	},
	9: {
		title: 'Gene 9: Profession',
		text: 'Developer',
		line: line9,
		lineTablet: lineTablet9,
	},
	10: {
		title: 'Gene 10: Clothing',
		text: 'Quantum suit',
		line: line10,
		lineTablet: lineTablet10,
	},
	11: {
		title: 'Gene 11: Attribute',
		text: 'Augmented Reality',
		line: line11,
		lineTablet: lineTablet11,
	},
	12: {
		title: 'Gene 12: Eyebrow and hair color',
		text: 'Gray hair and black eyebrows',
		line: line12,
		lineTablet: lineTablet12,
	},
	13: {
		title: 'Gene 13: Mutation',
		text: 'Heterosexual',
		line: line13,
		lineTablet: lineTablet13,
	},
	14: {
		title: 'Gene 14: gender',
		text: 'Female',
		line: line14,
		lineTablet: lineTablet14,
	},
};

export const Gens: React.FC = () => {
	// const [activeGen, setActiveGen] = useState(1);
	// setActiveGen(1)
	// const sliderBox = document.getElementById('slider-box');
	// let rect: any = {};
	// if (sliderBox) {
	// 	rect = sliderBox.getBoundingClientRect();
	// }
	const wrapper = document.getElementById('genes-wrapper');
	// console.log('here', wrapper, activeGen)
	if (!wrapper) {
		console.log('here')
		// setActiveGen(1)
	}

	const onScroll = (e: any) => {
		console.log('scrolled')
	}
	return (
		<section className={style.section}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.wrapper} id={'genes-wrapper'}>
					{/* <BlurredFigure className={style.eclipse} figure="ellipse" /> */}
					<h1 className={cx(style.title, 'headline-semi-large-font')}>
						Large number of genes
					</h1>
					<div className={style.content}>
						
						{!isMobileWidth() ? (
							<>
								<div className={style.genBlockTop}>

									
									<div className={style.genBlockLeft}>
										{
											Object.keys(gensInfo).slice(8).map((genId: any) => (
												<div key={genId} className={cx(style.genBlockOuter, style[`outer-block${genId}`])}>
													<div className={cx(style.genBlock, style[`block${genId}`])}>
														<img src={left} alt={''} />
														<div className={style.textBlock}>
															<p className={style.boxTitle}>
																{gensInfo[genId].title}
															</p>
															<p className={style.boxDescription}>{gensInfo[genId].text}</p>
														</div>
														<img src={right} alt={''} />
													</div>
													<img className={cx(style.line, style[`line${genId}`])} src={isMobileOrTabletWidth() ? gensInfo[genId].lineTablet :  gensInfo[genId].line} alt={''} />
												</div>
											))
										}
									</div>
									<picture>
										{/* <source srcSet={avatar} media="(min-width: 768px)" /> */}
										<img src={avatar} alt="gens"  loading={'lazy'} />
										<Border className={style.border} />
										{/* {isMobileWidth() && <img className={style.numbers} src={numbers} alt={''} />} */}
									</picture>
									<div className={style.genBlockRight}>
										{
											Object.keys(gensInfo).slice(0, 6).map((genId: any) => (
												<div key={genId} className={cx(style.genBlockOuter, style[`outer-block${genId}`])}>
													<img className={cx(style.line, style[`line${genId}`])} src={isMobileOrTabletWidth() ? gensInfo[genId].lineTablet :  gensInfo[genId].line} alt={''} />
													<div className={cx(style.genBlock, style[`block${genId}`])}>
														<img src={left} alt={''} />
														<div className={style.textBlock}>
															<p className={style.boxTitle}>
																{gensInfo[genId].title}
															</p>
															<p className={style.boxDescription}>{gensInfo[genId].text}</p>
														</div>
														<img src={right} alt={''} />
													</div>
												</div>
											))
										}
									</div>
								</div>
								<div className={style.genBlockBottom}>
									{
										Object.keys(gensInfo).slice(6, 8).map((genId: any) => (
											<div key={genId} className={cx(style.genBlockOuter, style[`outer-block${genId}`])}>
												<div className={cx(style.genBlock, style[`block${genId}`])}>
													<img src={left} alt={''} />
													<div className={style.textBlock}>
														<p className={style.boxTitle}>
															{gensInfo[genId].title}
														</p>
														<p className={style.boxDescription}>{gensInfo[genId].text}</p>
													</div>
													<img src={right} alt={''} />
												</div>
												<img className={cx(style.line, style[`line${genId}`])} src={isMobileOrTabletWidth() ? gensInfo[genId].lineTablet :  gensInfo[genId].line} alt={''} />
											</div>
										))
									}
								</div>
							</>
						) : (
							<>
								<picture>
									<source srcSet={avatarMob} media="(max-width: 767px)" />
									<img src={avatarMob} alt="gens"  loading={'lazy'} />
									<Border className={style.border} />
									{/* {isMobileWidth() && <img className={style.numbers} src={numbers} alt={''} />} */}
								</picture>
								<div className={style.scrollWrapper}>
									<div className={style.genBlocks}>
										{Object.keys(gensInfo).map((genId: any) => (
											<div key={genId} className={cx(style['genBlockOuter-mob'])}>
												<div className={cx(style.genBlock, style[`block${genId}`])} id={genId} onScroll={onScroll}>
													<img className={style.miniImg} src={avatarMob} alt={''} />
													<div className={style.textBlock}>
														<p className={style.boxTitle}>
															{gensInfo[genId].title}
														</p>
														<p className={style.boxDescription}>{gensInfo[genId].text}</p>
													</div>
													{/* <img src={right} alt={''} /> */}
												</div>
											</div>
										))}
									</div>
								</div>
							</>
						)}
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
};
