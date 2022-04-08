import React, { useRef, useEffect } from 'react';

import cx from 'classnames';
import style from 'components/pages/main/MainPreSale/SalePhases/SalePhases.module.scss';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import {isMobileWidth } from 'utils/responsive';
import { PhaseCard } from './PhaseCard/PhaseCard';
import DutchAuctionCard from './DutchAuctionCard';
import phaseFirstIllustration from './components/phase-1.png';
import phaseFirstIllustrationWebp from './components/phase-1.webp';
import phaseFirstIllustrationMobile from './components/phase-1_mobile.png';
import phaseFirstIllustrationMobileWebp from './components/phase-1_mobile.webp';
import phaseSecondIllustration from './components/phase-2.png';
import phaseSecondIllustrationWebp from './components/phase-2.webp';
import phaseSecondIllustrationMobile from './components/phase-2_mobile.png';
import phaseSecondIllustrationMobileWebp from './components/phase-2_mobile.webp';
import { controller } from 'controllers/RootController';
import { observer } from 'mobx-react-lite';

export const SalePhases: React.FC = observer(() => {
	const {phases, activePhaseSteps, phase2steps, activePhase} = controller.home.reserveController;
	const sliderElement = useRef<HTMLDivElement>(null);
	const sliderContentWrapper = useRef<HTMLDivElement>(null);
	const activePhaseWrapper = useRef<HTMLDivElement>(null);
	const passivePhaseWrapper = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const stagesWrapper = sliderElement.current;
		const liveWrapper = activePhaseWrapper.current;
		if (liveWrapper && stagesWrapper && isMobileWidth() && activePhase !== '1' ) {
			stagesWrapper.scrollTo({
				left: liveWrapper.offsetWidth
			});
		}
	}, [activePhaseWrapper.current]);

	return (
		<section className={style.section}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.wrapper}>
					<div className={style.titleBlock}>
						<h1 className={cx(style.title, 'headline-semi-large-font')}>
							Novatar Sales Phases
						</h1>

						<p className={cx('body-font-20', style.description)}>
							Get your Novatar through one of the Sales Phases! First 2 Phases (20k Novatars) will offer Novatars in batches of 1000, with the price increasing by 0.01 ETH for each consecutive batch. The last phase is a Dutch Auction.
						</p>
					</div>
				</div>
			</ConstrainedBox>
			<div className={style.novatarList}>
				<div className={style.sliderList} ref={sliderElement}>
					<ConstrainedBox boxClass={style.box}>
						<div className={style.wrapper}>
							<div className={style.phasesWrap} ref={sliderContentWrapper}>
								<div ref={activePhase === '1' ? activePhaseWrapper : passivePhaseWrapper}>
									<PhaseCard
										phase={phases[1]}
										stages={activePhaseSteps}
										image={phaseFirstIllustration}
										imageWebp={phaseFirstIllustrationWebp}
										mobileImage={phaseFirstIllustrationMobile}
										mobileImageWebp={phaseFirstIllustrationMobileWebp}
									/>
								</div>
								<div ref={activePhase === '2' ? activePhaseWrapper : passivePhaseWrapper}>
									<PhaseCard
										phase={phases[2]}
										stages={phase2steps}
										image={phaseSecondIllustration}
										imageWebp={phaseSecondIllustrationWebp}
										mobileImage={phaseSecondIllustrationMobile}
										mobileImageWebp={phaseSecondIllustrationMobileWebp}
									/>
								</div>
								<DutchAuctionCard
									phase={phases[3]}
								/>
							</div>
						</div>
					</ConstrainedBox>
				</div>
			</div>
		</section>
	);
});
