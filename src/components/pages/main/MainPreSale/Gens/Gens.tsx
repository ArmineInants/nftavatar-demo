import React, { useState } from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/Gens/Gens.module.scss';

import Image from 'components/common/Image';

import womanDesktop from './components/woman_desktop.png';
import womanDesktop2x from './components/woman_desktop@2x.png';
import womanDesktopWebp from './components/woman_desktop.webp';
import womanDesktopWebp2x from './components/woman_desktop@2x.webp';

import womanMobile from './components/woman_mobile.png';
import womanMobile2x from './components/woman_mobile@2x.png';
import womanMobileWebp from './components/woman_mobile.webp';
import womanMobileWebp2x from './components/woman_mobile@2x.webp';

import womanNovacityDesktop from './components/novacity/woman_novacity_desktop.png';
import womanNovacityDesktop2x from './components/novacity/woman_novacity_desktop@2x.png';
import womanNovacityDesktopWebp from './components/novacity/woman_novacity_desktop.webp';
import womanNovacityDesktopWebp2x from './components/novacity/woman_novacity_desktop@2x.webp';
import womanNovacityMobile from './components/novacity/woman_novacity_mobile.png';
import womanNovacityMobile2x from './components/novacity/woman_novacity_mobile@2x.png';
import womanNovacityMobileWebp from './components/novacity/woman_novacity_mobile.webp';
import womanNovacityMobileWebp2x from './components/novacity/woman_novacity_mobile@2x.webp';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { isMobileWidth } from 'utils/responsive';
import { createScrollStopListener } from 'utils/scrollStop';
import { getGensInfo, getLineKeyFromViewport } from './gensConfig';

const mobileBlockWidthDefault = 255;
const mobileBlockNovacityWidth = 242;
const mobileGap = 24;

interface GensProps {
	forNovacity?: boolean;
}

export const Gens: React.FC<GensProps> = ({forNovacity = false}) => {
	const containerRef: any = React.useRef();
	const [activeGen, setActiveGen] = useState(1);
	const gensInfo = getGensInfo(forNovacity);
	const mobileBlockWidth = forNovacity ? mobileBlockNovacityWidth : mobileBlockWidthDefault;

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
		<section className={cx(style.section, forNovacity && style.sectionForNovacity)} id={'genes'}>
			{!isMobileWidth() ? (
				<ConstrainedBox boxClass={style.box}>
					<div className={style.wrapper} id={'genes-wrapper'}>
						{!forNovacity &&
							<h1 className={cx(style.title, 'headline-semi-large-font')}>
								Large number of genes
							</h1>
						}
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
														<img
															className={style.miniImg}
															src={gensInfo[genId].part}
															alt={''}
															loading="lazy"
														/>
														<div className={style.textBlock}>
															<p className={style.boxTitle}>
																{gensInfo[genId].title}
															</p>
															<p className={style.boxDescription}>
																{gensInfo[genId].text}
															</p>
														</div>
													</div>
													<img
														className={cx(
															style.line,
															style[`line${genId}`]
														)}
														src={gensInfo[genId][getLineKeyFromViewport()]}
														alt={''}
														loading="lazy"
													/>
												</div>
											))}
									</div>
									{forNovacity ? (
										<Image
											alt="woman"
											desktop={womanNovacityDesktop}
											desktop2x={womanNovacityDesktop2x}
											desktopWebp={womanNovacityDesktopWebp}
											desktopWebp2x={womanNovacityDesktopWebp2x}
										/>
									) : (
										<Image
											alt="woman"
											desktop={womanDesktop}
											desktop2x={womanDesktop2x}
											desktopWebp={womanDesktopWebp}
											desktopWebp2x={womanDesktopWebp2x}
											// withShimmer
										/>
									)}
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
														src={gensInfo[genId][getLineKeyFromViewport()]}
														alt={''}
														loading="lazy"
													/>
													<div
														className={cx(
															style.genBlock,
															style[`block${genId}`]
														)}
													>
														<img
															className={style.miniImg}
															src={gensInfo[genId].part}
															alt={''}
															loading="lazy"
														/>
														<div className={style.textBlock}>
															<p className={style.boxTitle}>
																{gensInfo[genId].title}
															</p>
															<p className={style.boxDescription}>
																{gensInfo[genId].text}
															</p>
														</div>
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
													<img
														className={style.miniImg}
														src={gensInfo[genId].part}
														alt={''}
														loading="lazy"
													/>
													<div className={style.textBlock}>
														<p className={style.boxTitle}>
															{gensInfo[genId].title}
														</p>
														<p className={style.boxDescription}>
															{gensInfo[genId].text}
														</p>
													</div>
												</div>
												<img
													className={cx(
														style.line,
														style[`line${genId}`]
													)}
													src={gensInfo[genId][getLineKeyFromViewport()]}
													alt={''}
													loading="lazy"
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
							{!forNovacity &&
								<h1 className={cx(style.title, 'headline-semi-large-font')}>
									Large number of genes
								</h1>
							}
							<div className={style.content}>
								{forNovacity ? (
										<Image
											alt="woman"
											mobile={womanNovacityMobile}
											mobile2x={womanNovacityMobile2x}
											mobileWebp={womanNovacityMobileWebp}
											mobileWebp2x={womanNovacityMobileWebp2x}
										/>
									) : (
										<Image
											alt="woman"
											mobile={womanMobile}
											mobile2x={womanMobile2x}
											mobileWebp={womanMobileWebp}
											mobileWebp2x={womanMobileWebp2x}
											withShimmer
										/>
									)}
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
										style={{ width: `${mobileBlockWidth}px` }}
									>
										<img
											className={cx(style.lineMob, style[`lineMob${genId}`])}
											src={gensInfo[genId][getLineKeyFromViewport()]}
											alt={''}
										/>
										<div
											className={cx(style.genBlock, style[`block${genId}`])}
											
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
										</div>
									</div>
								))}
								<div className={style.fakeBlock} />
							</div>
						</ConstrainedBox>
					</div>
				</>
			)}
		</section>
	);
};
