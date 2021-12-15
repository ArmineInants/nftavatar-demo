import React from 'react';

import style from 'components/pages/main/MainPreSale/EarningExplanation/EarningExplanation.module.scss';
// import purpleOr from 'static/icons/MainPage/or-purple.svg';
// import downBlue from 'static/icons/MainPage/down-blue.svg';
import { Button } from 'components/common/buttons/Button/Button';
import cx from 'classnames';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { controller } from 'controllers/RootController';
import { ERoute } from 'enum/route';
import { GradientText } from 'components/common/GradientText/GradientText';

export const EarningExplanation: React.FC = () => {
	const goToMarket = () => {
		controller.router.changePage(ERoute.Marketplace);
	};

	return (
		<div className={style.earningsExplanationWrapper}>
			<ConstrainedBox>
				<div className={style.title}>
					<span className={style.titleLimiter}>
						{'How to start earning with your NFT dragon'}
					</span>
				</div>
				<div className={cx(style.blocksWrapper, 'headline-micro-font')}>
					<div className={cx(style.gradientText, style.gradientText__step1)}>
						<GradientText>OPTION 1</GradientText>
					</div>
					<div className={cx(style.gradientText, style.gradientText__step2)}>
						<GradientText>OPTION 2</GradientText>
					</div>
					<div className={style.buyAnEgg}>
						<div className={style.border} />
						<div>
							<span className={style.boldText}>Mint an egg</span> with the Legendary
							Dragon and start generating ETH.
						</div>
						<div className={style.buttonWrapper}>
							<Button
								fullWidth
								buttonType={'void'}
								size={'large'}
								icon
								onClick={goToMarket}
							>
								Get an Egg
							</Button>
						</div>
					</div>
					<div className={style.breedYourDragon}>
						<div className={style.border} />
						After the Hatching day, buy an NFT Dragon and start breeding. Collecting all
						the 25 genes means you get your Legendary.
					</div>
					{/*<div className={style.buyARandomEgg}>*/}
					{/*	<div className={style.border} />*/}
					{/*	<img src={downBlue} alt={''} className={style.downBlue} />*/}
					{/*	<img src={purpleOr} alt={''} className={style.orPurple} />*/}
					{/*	<div>*/}
					{/*		<span className={style.boldText}>Buy a random egg {'->'}</span> get*/}
					{/*		Common, Epic or Legendary dragon*/}
					{/*	</div>*/}
					{/*	<div className={style.buttonWrapper}>*/}
					{/*		<Button*/}
					{/*			fullWidth*/}
					{/*			buttonType={'void'}*/}
					{/*			size={'large'}*/}
					{/*			icon*/}
					{/*			onClick={goToMarket}*/}
					{/*		>*/}
					{/*			Get an Egg*/}
					{/*		</Button>*/}
					{/*	</div>*/}
					{/*</div>*/}
				</div>
			</ConstrainedBox>
		</div>
	);
};
