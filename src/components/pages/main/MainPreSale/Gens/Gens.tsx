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
import eclipse from 'static/images/MainPage/pre-sale-eclipse/eclipse-round.svg';

// import { ReactComponent as TwitterIoon } from 'static/icons/Socials/dark/twitter.svg';

// import { langService } from 'services/LangService';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { isMobileWidth } from 'utils/responsive';
const gensInfo: any = {
	1: {
		title: 'Gene 1: Hairstyle and headdress',
		text: 'This gene defines the hairstyle and headdress design your Novatar possesses. ',
	},
	2: {
		title: 'Gene 2: Eyes and eyebrows',
		text: 'Тhe gene responsible for the eyes and eyebrows determines the shape of the eyes, and eyebrows of your Novator.',
	},
	3: {
		title: 'Gene 3: Color of Eyes',
		text: 'The gene determines the color shade of your Novatar’s eyes.',
	},
	4: {
		title: 'Gene 4: nose',
		text: 'Which sort of nose does your Novatar have? This is determined by this gene. ',
	},
	5: {
		title: 'Gene 5: Mouth',
		text: 'If eyes are a window to the soul, lips may be a framework to our character. This gene defines the shape of your Novatar’s mouth.',
	},
	6: {
		title: 'Gene 6: Head shape',
		text: 'Head shapes can be different, depending on the forehead, cheekbone width, jawline, and face length.',
	},
	7: {
		title: 'Gene 7: Stubble and beard',
		text: 'Does your Novatar have stubble or beard? What color, shape, or length do these attributes have decides the gene responsible for them. ',
	},
	8: {
		title: 'Gene 8: Color of the skin',
		text: 'All skin colors are beautiful. Find out your Novatar’s skin color by this gene.',
	},
	9: {
		title: 'Gene 9: Profession',
		text: 'Novatars have professions. Whether it’s a doctor or a developer, the profession is determined by this gene.',
	},
	10: {
		title: 'Gene 10: Clothing',
		text: 'Novatars are stylish! What’s your Novatar’s style, how does it cloth determines this gene.',
	},
	11: {
		title: 'Gene 11: Attribute',
		text: 'If there are additional attributes your Novatar possesses, they are determined by this gene.',
	},
	12: {
		title: 'Gene 12: Eyebrow and hair color',
		text: 'I could be green or pink or black or white. I could be every color you like :) The gene is responsible for the eyebrow and hair color of the Novatar.',
	},
	13: {
		title: 'Gene 13: Mutation',
		text: 'Sexual orientation is described by this gene.',
	},
	14: {
		title: 'Gene 14: gender',
		text: 'This gene determines the Novatar’s gender.',
	},
};

export const Gens: React.FC = () => {
	return (
		<section className={style.section}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.wrapper}>
					<img src={eclipse} alt={''} className={style.eclipse} />
					<h1 className={cx(style.title, 'headline-semi-large-font')}>
						Large number of gens
					</h1>
					<div className={style.content}>
						<picture>
							<source srcSet={avatar} media="(min-width: 768px)" />
							<img src={avatar} alt="gens"  loading={'lazy'} />
							{isMobileWidth() && <img className={style.numbers} src={numbers} alt={''} />}
						</picture>
						{Object.keys(gensInfo).map((genId: any) => (
							<div key={genId} className={cx(style.genBlock, style[`block${genId}`])}>
								<img src={left} alt={''} />
								<div className={style.textBlock}>
									<p className={cx(style.boxTitle, 'body-font-14')}>
										{gensInfo[genId].title}
									</p>
									<p className={'body-font-12'}>{gensInfo[genId].text}</p>
								</div>
								<img src={right} alt={''} />
							</div>
						))}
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
