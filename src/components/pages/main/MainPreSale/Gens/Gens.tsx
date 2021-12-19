import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/Gens/Gens.module.scss';

import avatar from './components/Avatar.png';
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
import line14 from './components/line-14.svg';
import numbers from './components/numbers.svg';

// import { ReactComponent as TwitterIoon } from 'static/icons/Socials/dark/twitter.svg';

// import { langService } from 'services/LangService';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { BlurredFigure } from 'components/common/BlurredFigure/BlurredFigure';
import { isMobileWidth } from 'utils/responsive';
const gensInfo: any = {
	1: {
		title: 'Gene 1: Hairstyle and headdress',
		text: 'Long hair without head unit',
	},
	2: {
		title: 'Gene 2: Eyes and eyebrows',
		text: 'Large cut of the eyes',
	},
	3: {
		title: 'Gene 3: Color of Eyes',
		text: 'Brown eyes',
	},
	4: {
		title: 'Gene 4: nose',
		text: 'Pontic nose',
	},
	5: {
		title: 'Gene 5: Mouth',
		text: 'Full lips',
	},
	6: {
		title: 'Gene 6: Head shape',
		text: 'Oval head shape',
	},
	7: {
		title: 'Gene 7: Stubble and beard',
		text: 'No beard or stubble',
	},
	8: {
		title: 'Gene 8: Color of the skin',
		text: 'Bronze skin',
	},
	9: {
		title: 'Gene 9: Profession',
		text: 'Developer',
	},
	10: {
		title: 'Gene 10: Clothing',
		text: 'Quantum suit',
	},
	11: {
		title: 'Gene 11: Attribute',
		text: 'Augmented Reality',
	},
	12: {
		title: 'Gene 12: Eyebrow and hair color',
		text: 'Gray hair and black eyebrows',
	},
	13: {
		title: 'Gene 13: Mutation',
		text: 'Heterosexual',
	},
	14: {
		title: 'Gene 14: gender',
		text: 'Female',
	},
};

// const settings = {
// 	infinite: true,
// 	speed: 3000,
// 	slidesToShow: 2,
// 	autoplay: false,
// 	arrows: false,
// 	// centerMode: true,
// 	centerPadding: '0px',
// };

export const Gens: React.FC = () => {
	return (
		<section className={style.section}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.wrapper}>
					<BlurredFigure className={style.eclipse} figure="ellipse" />
					<h1 className={cx(style.title, 'headline-semi-large-font')}>
						Large number of gens
					</h1>
					<div className={style.content}>
						<picture>
							<source srcSet={avatar} media="(min-width: 768px)" />
							<img src={avatar} alt="gens"  loading={'lazy'} />
							{isMobileWidth() && <img className={style.numbers} src={numbers} alt={''} />}
						</picture>
						<div className={style.scrollWrapper}>
							<div className={style.scrollContent}>
								<div className={style.genBlockRight}>
									{
										Object.keys(gensInfo).slice(0, 6).map((genId: any) => (
											<div key={genId} className={cx(style.genBlock, style[`block${genId}`])}>
												<img src={left} alt={''} />
												<div className={style.textBlock}>
													<p className={style.boxTitle}>
														{gensInfo[genId].title}
													</p>
													<p className={style.boxDescription}>{gensInfo[genId].text}</p>
												</div>
												<img src={right} alt={''} />
											</div>
										))
									}
								</div>
								<div className={style.genBlockBottom}>
									{
										Object.keys(gensInfo).slice(6, 8).map((genId: any) => (
											<div key={genId} className={cx(style.genBlock, style[`block${genId}`])}>
												<img src={left} alt={''} />
												<div className={style.textBlock}>
													<p className={style.boxTitle}>
														{gensInfo[genId].title}
													</p>
													<p className={style.boxDescription}>{gensInfo[genId].text}</p>
												</div>
												<img src={right} alt={''} />
											</div>
										))
									}
								</div>
								<div className={style.genBlockLeft}>
									{
										Object.keys(gensInfo).slice(8).map((genId: any) => (
											<div key={genId} className={cx(style.genBlock, style[`block${genId}`])}>
												<img src={left} alt={''} />
												<div className={style.textBlock}>
													<p className={style.boxTitle}>
														{gensInfo[genId].title}
													</p>
													<p className={style.boxDescription}>{gensInfo[genId].text}</p>
												</div>
												<img src={right} alt={''} />
											</div>
										))
									}
								</div>
								{/*<div className={style.genBlocks}>*/}
								{/*	{Object.keys(gensInfo).map((genId: any) => (*/}
								{/*		<div key={genId} className={cx(style.genBlock, style[`block${genId}`])}>*/}
								{/*			<img src={left} alt={''} />*/}
								{/*			<div className={style.textBlock}>*/}
								{/*				<p className={style.boxTitle}>*/}
								{/*					{gensInfo[genId].title}*/}
								{/*				</p>*/}
								{/*				<p className={style.boxDescription}>{gensInfo[genId].text}</p>*/}
								{/*			</div>*/}
								{/*			<img src={right} alt={''} />*/}
								{/*		</div>*/}
								{/*	))}*/}
								{/*</div>*/}

							</div>
						</div>
						{!isMobileWidth() && (
							<>
								<img className={cx(style.line, style.line1)} src={line1} alt={''} />
								<img className={cx(style.line, style.line2)} src={line2} alt={''} />
								<img className={cx(style.line, style.line3)} src={line3} alt={''} />
								<img className={cx(style.line, style.line4)} src={line4} alt={''} />
								<img className={cx(style.line, style.line5)} src={line5} alt={''} />
								<img className={cx(style.line, style.line6)} src={line6} alt={''} />
								<img className={cx(style.line, style.line7)} src={line7} alt={''} />
								<img className={cx(style.line, style.line8)} src={line8} alt={''} />
								{/* <img className={cx(style.line, style.line9)} src={line9} alt={''} /> */}
								<img className={cx(style.line, style.line10)} src={line9} alt={''} />
								<img className={cx(style.line, style.line11)} src={line10} alt={''} />
								<img className={cx(style.line, style.line12)} src={line11} alt={''} />
								<img className={cx(style.line, style.line13)} src={line12} alt={''} />
								<img className={cx(style.line, style.line14)} src={line14} alt={''} />
							</>
						)}
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
};
