import React from 'react';
import classNames from 'classnames';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { Button } from 'components/common/buttons/Button/Button';
import { observer } from 'mobx-react-lite';
import { format } from 'date-fns';

import { mainScreenVideoPath, mainScreenVideoPoster } from 'constants/static';
import { viewportScrollTo } from 'utils/viewport';
import { isMobileWidth } from 'utils/responsive';
import { controller } from 'controllers/RootController';
import { ESaleStageState } from 'controllers/presale/ReserveController';
import SoldImage from 'components/pages/main/MainPreSale/AvatarReservation/components/sold-out.png';
import SoldImageTab from 'components/pages/main/MainPreSale/AvatarReservation/components/sold-out-tablet.png';
import SoldImageMob from 'components/pages/main/MainPreSale/AvatarReservation/components/sold-out-mobile.png';
import Image from 'components/common/Image';
import { ReactComponent as ArrowIcon } from 'static/icons/ArrowRight2.svg';
import { ReactComponent as CalendarIcon } from 'static/icons/Calendar.svg';
import videoMobile from 'static/videos/Novatar-MainPage_mobile.mp4';

import baby from './components/baby_desktop.png';
import baby2x from './components/baby_desktop@2x.png';
import babyWebp from './components/baby_desktop.webp';
import babyWebp2x from './components/baby_desktop@2x.webp';

import { SaleStageLine } from '../SalePhases/SaleStageLine/SaleStageLine';
import InfoCard from './InfoCard';
import style from './MainScreen.module.scss';

const assets = {
	videoMobile: mainScreenVideoPath,
	video: mainScreenVideoPath,
	poster: mainScreenVideoPoster,
};

const calendarHref = 'https://www.google.com/calendar/render?action=TEMPLATE&text=Novatar+Sales+Start&details=Novatar+is+tech+advanced+NFT-collection+of+babies+that+can+grow+up+into+adults.+We+genuinely+are+endeavoring+to+revolutionize+the+experience+users+have+with+NFTs+while+celebrating+inclusivity%2C+diversity+and+self-expression.+During+the+first+Wishlist+Sales+Round+we+have+successfully+sold+1%2C500+Novatars+for+0.1+ETH+each.+%0A%0AOn+April+4+we+will+start+the+first+Sales+Phase+of+Novatar%2C+during+which+500+Novatars+will+be+offered+with+a+price+of+0.11+ETH.+The+next+Round+will+contain+1%2C000+Novatars+and+will+be+offered+for+0.12+ETH+for+each+NFT.%0A%0AGet+your+Novatar+through+one+of+the+Sales+Phases%21+First+2+Phases+%2820k+Novatars%29+will+offer+Novatars+in+batches+of+1%2C000%2C+with+the+price+increasing+by+0.01+ETH+for+each+consecutive+batch.+The+last+phase+is+a+Dutch+Auction.%0A%0AWebsite%3A+thenovatar.com&dates=20220404T160000Z%2F20220404T161000Z';

export const MainScreen: React.FC = observer(() => {
	const { currentSale, activePhaseSteps, phase2steps, activePhase } = controller.home.reserveController;
	const { presaleDate } = controller.home;
	const status = currentSale.state;
	const isSoon = currentSale.isSoon;
	const date = format(presaleDate, 'MMMM d');
	const time = '12';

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
										<div className={style.center__info__yourNovatar__secondRow}>
											{
												isSoon ? 'The sales will' : `The Sales of ${currentSale.quantity} Novatars are`
											}
											<div className={style.center__info__yourNovatar__secondRow__live}>
												{	isSoon ? ' start soon' : ' NOW LIVE!'}
											</div>
											{ isSoon &&  ', stay tuned!'}
										</div>
									</div>
								)
							}
							<div className={style.center__info__buttons}>
								<Button
									buttonType="battery"
									size="small"
									disabled={false}
									onClick={() => viewportScrollTo('avatar-reservation')}
									isLoading={false}
									width={264}
									height={80}
									animated
									batterySize={status === ESaleStageState.Live && !isSoon ? 'big' : 'small'}
									classNames={[style.center__info__button]}
								>
									<span className={style.center__info__button__label}>
										{ status === ESaleStageState.Live && !isSoon ? 'buy now' : 'Get a Novatar'}
									</span>
									<ArrowIcon className={style.center__info__button__icon} />
								</Button>
								{
									status === ESaleStageState.Pending && (
										<a
											rel="noreferrer"
											className={style.center__info__buttons__addToCalendar}
											href={calendarHref}
											target="_blank"
										>
											<CalendarIcon />
											ADD TO CALENDAR
										</a>
									)
								}
							</div>
							{
								status === ESaleStageState.Pending && (
									<>
										<div className={style.center__info__dateBlock}>
											<InfoCard
												icon={<CalendarIcon />}
												firstLabel={date}
												secondLabel={`${time} PM EST`}
											/>
										</div>
										<div className={style.center__info__priceBlock}>
											<InfoCard
												icon={(
													<Image
														alt="novatar mini"
														className={style.center__info__novatarMini}
														desktop={baby}
														desktop2x={baby2x}
														desktopWebp={babyWebp}
														desktopWebp2x={babyWebp2x}
													/>
												)}
												firstLabel={`${currentSale.price} ETH`}
												secondLabel="for a Novatar"
											/>
										</div>
									</>
								)
							}
						</div>
					</div>
					<div className={style.avatarsContainer}>
						{
							isMobileWidth() ? (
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
									<source src={videoMobile} type="video/mp4" />
								</video>
							) : (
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
							)
						}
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
				<div className={style.stagesWrap}>
					<SaleStageLine
						stages={activePhase === '1' ? activePhaseSteps : phase2steps}
						id={'main'}
						forMainPage
					/>
				</div>
			</div>
		</section>
	);
});
