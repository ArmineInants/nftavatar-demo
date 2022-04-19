import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/Specialness/Specialness.module.scss';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import Image from 'components/common/Image';
import leftAvatar from './components/left_avatar.png';
import leftAvatar2x from './components/left_avatar@2x.png';
import leftAvatarWebp from './components/left_avatar.webp';
import leftAvatarWebp2x from './components/left_avatar@2x.webp';

import centerAvatar from './components/center_avatar.png';
import centerAvatar2x from './components/center_avatar@2x.png';
import centerAvatarWebp from './components/center_avatar.webp';
import centerAvatarWebp2x from './components/center_avatar@2x.webp';

import rightAvatar from './components/right_avatar.png';
import rightAvatar2x from './components/right_avatar@2x.png';
import rightAvatarWebp from './components/right_avatar.webp';
import rightAvatarWebp2x from './components/right_avatar@2x.webp';

import profession1 from './components/profession1@2x.png';
import profession2 from './components/profession2@2x.png';
import profession3 from './components/profession3@2x.png';
import profession4 from './components/profession4@2x.png';
import profession5 from './components/profession5@2x.png';

const professions = [
	{
		label: 'developer',
		img: profession1,
		percent: 4,
	},
	{
		label: 'doctor',
		img: profession2,
		percent: 3,
	},
	{
		label: 'blogger',
		img: profession3,
		percent: 3,
	},
	{
		label: 'astronaut',
		img: profession4,
		percent: 1,
	},
	{
		label: 'designer',
		img: profession5,
		percent: 1,
	},
]

export const Specialness: React.FC = () => {
	return (
		<section className={style.section} id={'specialness-section'}>
			<h1 className={cx(style.title, 'headline-semi-large-font')}>
				What makes <br className={'show-mobile'} />your Novatar
			</h1>
			<div className={style.reallySpecial}>
				<div className={style.square} />
				<span>REALLY SPECIAL</span>
				<div className={style.square} />
			</div>
			<ConstrainedBox>
				<div className={style.wrapper}>
					<div className={cx(style.upperBlock, 'hidden-mobile')}>
						<div className={style.infoBlock}>
							<h2>Some Novatars will develop <br className={'show-tablet'} /><span className={'accentText'}>super rare</span> genes after the Reveal</h2>
							<p>All Novatars are different - they vary in many ways, just like real people. But some Novatars will become more valuable and rare after the Reveal, due to their hidden genes!</p>
						</div>
						<div className={style.imgBlock}>
							<div className={style.imageLeft}>
								<Image
									alt=""
									desktop={leftAvatar}
									desktop2x={leftAvatar2x}
									desktopWebp={leftAvatarWebp}
									desktopWebp2x={leftAvatarWebp2x}
									withShimmer
								/>
							</div>
							<div className={style.imageCenter}>
								<Image
									alt=""
									desktop={centerAvatar}
									desktop2x={centerAvatar2x}
									desktopWebp={centerAvatarWebp}
									desktopWebp2x={centerAvatarWebp2x}
									withShimmer
								/>
							</div>
							<div className={style.imageRight}>
								<Image
									alt=""
									desktop={rightAvatar}
									desktop2x={rightAvatar2x}
									desktopWebp={rightAvatarWebp}
									desktopWebp2x={rightAvatarWebp2x}
									withShimmer
								/>
							</div>
						</div>
					</div>
					<div className={style.lowerBlock}>
						<div className={style.block1}>
							<div className={cx(style.number, 'show-mobile')}>1</div>
							<h2>PROFESSION</h2>
							<p>Only <span className={'accentText'}>12%</span> of Novatars will get <br />gene "Profession"</p>
							<div className={style.row1}>
								{professions.slice(0, 3).map((profession: any) => (
									<div className={style.professionItem} key={profession.label}>
										<div className={style.professionImg}>
											<Image
												alt=""
												desktop={profession.img}
												desktop2x={profession.img}
												withShimmer
											/>
										</div>
										<div className={style.professionLabel}>{profession.label}</div>
										<div className={style.percent}>{profession.percent}%</div>
									</div>
								))}
							</div>
							<div className={style.row2}>
								{professions.slice(3, 5).map((profession: any) => (
									<div className={style.professionItem} key={profession.label}>
										<div className={style.professionImg}>
											<Image
												alt=""
												desktop={profession.img}
												desktop2x={profession.img}
												withShimmer
											/>
										</div>
										<div className={style.professionLabel}>{profession.label}</div>
										<div className={style.percent}>{profession.percent}%</div>
									</div>
								))}
							</div>
						</div>
						<div className={style.block2}>
							<div className={cx(style.rainbow, 'hidden-mobile')}>
								<div />
								<div />
								<div />
								<div />
								<div />
								<div />
							</div>
							<div className={style.content}>
								<div className={cx(style.number, 'show-mobile')}>2</div>
								<h2>SEXUAL ORIENTATION</h2>
								<p>Novatars celebrate diversity: <br className={'show-mobile'} />some will be <span className={'hidden-mobile'}>Homosexual, Bisexual, or Trans! </span><span className={cx('show-mobile', style.orientation)}><span>Homosexual</span> <span>Bisexual</span> <span>Trans</span></span>So be aware that your baby will <br />be <span className={'accentText'}>super special!</span></p>
							</div>
						</div>

					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
};
