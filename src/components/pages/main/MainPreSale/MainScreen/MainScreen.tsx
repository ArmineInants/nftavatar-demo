import React from 'react';
import classNames from 'classnames';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { Button } from 'components/common/buttons/Button/Button';
import { observer } from 'mobx-react-lite';
import { format, fromUnixTime } from 'date-fns';

import { mainScreenVideoPath, mainScreenVideoPoster } from 'constants/static';
import { viewportScrollTo } from 'utils/viewport';
import { controller } from 'controllers/RootController';
import { ESaleStageState } from 'controllers/presale/ReserveController';
import SoldImage from 'components/pages/main/MainPreSale/AvatarReservation/components/sold-out.png';
import SoldImageTab from 'components/pages/main/MainPreSale/AvatarReservation/components/sold-out-tablet.png';
import SoldImageMob from 'components/pages/main/MainPreSale/AvatarReservation/components/sold-out-mobile.png';
import { ReactComponent as ArrowIcon } from 'static/icons/ArrowRight2.svg';
import { ReactComponent as CalendarIcon } from 'static/icons/Calendar.svg';

import style from './MainScreen.module.scss';
import novatarMini from './components/novatar-mini.png';
import InfoCard from './InfoCard';
import { SaleStageLine } from '../SalePhases/SaleStageLine/SaleStageLine';

const assets = {
	video: mainScreenVideoPath,
	poster: mainScreenVideoPoster,
};

export const MainScreen: React.FC = observer(() => {
	const { currentSale, activePhaseSteps, phase2steps, activePhase } = controller.home.reserveController;
	const { presaleDate } = controller.home;
	const status = currentSale.state;
	const isSoon = currentSale.isSoon;
	const date = format(fromUnixTime(presaleDate), 'd MMMM');
	const time = format(fromUnixTime(presaleDate), 'h:mm');

	const Square = () => <div className={style.square} />;

	return (
		<section className={classNames(style.mainScreen, {
			[style.soldOut]: status === ESaleStageState.SoldOut,
			[style.notStarted]: status === ESaleStageState.Pending,
			[style.started]: status === ESaleStageState.Live,
		})}>
			<picture>
				<source srcSet={SoldImageMob} media="(max-width: 767px)" />
				<source srcSet={SoldImageTab} media="(max-width: 1279px)" />
				<img
					src={SoldImage}
					alt="outline"
					className={style.sold_top_image}
					loading={'lazy'}
				/>
			</picture>
			<div className={style.sectionInner}>
				<div className={style.presale_finished_container}>
					<div className={style.sold_image_container}>
						<picture>
							<source srcSet={SoldImageMob} media="(max-width: 767px)" />
							<source srcSet={SoldImageTab} media="(max-width: 1279px)" />
							<img src={SoldImage} alt="outline" loading={'lazy'} />
						</picture>
						<div className={style.main_screen_yellow_line_dad}>
							<span className={style.yellow_black_line_text}>
								The Wishlist is sold out!
							</span>
						</div>
					</div>
				</div>
				<ConstrainedBox boxClass={classNames(style.box)}>
					<div className={style.center}>
						<h1 className={classNames(style.title)}>
							<span className={style.inline}>
								<span className={classNames(style.accentText, 'blueText')}>NFT </span>
								avatars
							</span>
							<span className={classNames(style.subtitle)}>
								{' '}
								that{' '}
								<span className={classNames(style.accentText, 'blueText', style.appear)}>
									grow up
								</span>
							</span>
						</h1>

						<div className={style.description}>
							A limited collection of 25K NFT avatars that can age from a baby into an adult
						</div>
						<div className={style.center__info}>
							{
								status === ESaleStageState.Live && (
									<div className={style.center__info__yourNovatar}>
										<div className={style.center__info__yourNovatar__firstRow}>
											<Square />
											Get your Novatar
											<Square />
										</div>
										{
											isSoon && (
												<div className={style.center__info__yourNovatar__secondRow}>
													The sales will
													<div className={style.center__info__yourNovatar__secondRow__live}>
														&nbsp;start soon
													</div>
													, stay tuned!
												</div>
											)
										}
										{
											!isSoon && (
												<div className={style.center__info__yourNovatar__secondRow}>
													{`The Sales of ${currentSale.quantity} Novatars are`}
													<div className={style.center__info__yourNovatar__secondRow__live}>
														{' NOW LIVE!'}
													</div>
												</div>
											)
										}
									</div>
								)
							}
							<Button
								buttonType="battery"
								size="small"
								disabled={false}
								onClick={() => viewportScrollTo('avatar-reservation')}
								isLoading={false}
								width={264}
								height={80}
								animated
								batterySize="big"
								classNames={[style.center__info__button]}
							>
								{
									status === ESaleStageState.Live
										? 'buy now '
										: 'Get a Novatar '
								}
								<ArrowIcon className={style.center__info__button__icon} />
							</Button>
							{
								status === ESaleStageState.Pending && (
									<>
										<InfoCard
											icon={<CalendarIcon />}
											firstLabel={date}
											secondLabel={`${time} PM EST`}
											className={style.center__info__dateBlock}
										/>
										<InfoCard
											icon={(
												<img
													alt="novatar mini"
													src={novatarMini}
													className={style.center__info__novatarMini}
												/>
											)}
											firstLabel={`${currentSale.price} ETH`}
											secondLabel="for a Novatar"
											className={style.center__info__priceBlock}
										/>
									</>
								)
							}
						</div>
					</div>
					<div className={style.avatarsContainer}>
						<video
							id="promoVideo"
							autoPlay
							muted={true}
							loop
							controls={false}
							preload="metadata"
							poster={assets.poster}
							playsInline
						>
							<source src={assets.video} type="video/mp4" />
						</video>
					</div>
					<div className={style.salesPhases}>
						<div className={style.salesPhases__title}>
							Novatar Sales
							<div className={style.salesPhases__title__phases}>
								{' phases'}
							</div>
						</div>
					</div>
				</ConstrainedBox>
				<ConstrainedBox boxClass={style.stagesBox}>
					<div className={style.stagesWrap}>
						<SaleStageLine stages={activePhase === '1' ? activePhaseSteps : phase2steps} id={'main'} />
					</div>

				</ConstrainedBox>
			</div>
		</section>
	);
});
