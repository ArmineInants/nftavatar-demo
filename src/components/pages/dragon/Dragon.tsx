import { observer } from 'mobx-react-lite';
import cx from 'classnames';

import style from 'components/pages/dragon/Dragon.module.scss';

import { DragonName } from 'components/pages/dragon/DragonName/DragonName';
import { DragonManagement } from 'components/pages/dragon/DragonManagement/DragonManagement';
import { DragonChart } from 'components/pages/dragon/DragonChart/DragonChart';
import { DragonBio } from 'components/pages/dragon/DragonBio/DragonBio';
import { DragonCard } from 'components/pages/dragon/DragonCard/DragonCard';
import { DragonAttributes } from 'components/pages/dragon/DragonAttributes/DragonAttributes';
import { DragonParents } from 'components/pages/dragon/DragonParents/DragonParents';
import { DragonChildren } from 'components/pages/dragon/DragonChildren/DragonChildren';
import { GoToArena } from 'components/pages/dragon/GoToArena/GoToArena';
import { LikeShare } from 'components/pages/dragon/LikeShare/LikeShare';
import { CancelSell } from 'components/pages/dragon/DragonChart/ActionSlots/CancelSell';
import { CancelBreed } from 'components/pages/dragon/DragonChart/ActionSlots/CancelBreed';
import { BuyWithETH } from 'components/pages/dragon/DragonChart/ActionSlots/BuyWithETH';
import { BreedWithETH } from 'components/pages/dragon/DragonChart/ActionSlots/BreedWithETH';

import { NotFound } from 'components/pages/notFound/NotFound';

import { controller } from 'controllers/RootController';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { ContentLayout } from 'components/layout/contentLayout/ContentLayout';

import { Button } from 'components/common/buttons/Button/Button';
import { BackdropLoader } from 'components/common/Loader/BackdropLoader/BackdropLoader';
import { Pending } from 'components/common/Pending/Pending';

import { EDragonStatus } from 'enum/DragonStatus';
import { EChartColors } from 'enum/charts';
import { ERoute } from 'enum/route';
import { EPageStatuses } from 'enum/pageStatus';

import { langService } from 'services/LangService';

import { ReactComponent as WarningIcon } from 'static/icons/WarningIcon.svg';

import { EAsyncState } from 'enum/async';

export const Dragon = observer(() => {
	const { dragonPage } = controller;

	if (!dragonPage) {
		return null;
	}

	const { dragonId } = dragonPage;

	const dragon = controller.getDragonFromStore(dragonId);

	if (!dragon) {
		return null;
	}

	if (dragonPage.isPageNotFound()) {
		return <NotFound />;
	}

	if (dragonPage.loadingStatus === EPageStatuses.LOADING) {
		return <BackdropLoader />;
	}

	const share = controller.share;
	const dragonGifting = controller.giftDragon;
	const canUserManageDragon = dragon.isUsersDragon();

	return (
		<ConstrainedBox>
			<ContentLayout
				breadcrumbs={[
					{
						link: ERoute.Main,
						text: langService.getTranslationByPath('pages', 'main', 'title'),
					},
					{
						link: ERoute.Marketplace,
						text: langService.getTranslationByPath('pages', 'marketplace', 'title'),
					},
					{
						text: dragon.name || '',
					},
				]}
				breadcrumbsClass={style.breadcrumbs}
			>
				<div
					className={cx(
						canUserManageDragon ? style.dragonInfo : style.notUserDragonInfo,
						(dragon.status === EDragonStatus.Selling ||
							dragon.status === EDragonStatus.Siring) &&
							style.dragonInfo__withoutArena
					)}
				>
					{canUserManageDragon && (
						<GoToArena
							status={dragon.status}
							putToArena={dragonPage.putToArena}
							withDrawFromArena={dragonPage.withDrawFromArena}
						/>
					)}
					<DragonCard
						genesCount={dragon.genesCount}
						name={dragon.name}
						battleWinsAmount={dragon.battleWinsAmount}
						image={dragon.image}
						type={dragon.type}
						status={dragon.status}
						totalBreed={dragon.totalBreed}
						totalEarned={dragon.totalEarned}
						wrapperClass={style.dragonCard}
					/>
					<DragonName
						name={dragon.name}
						id={dragon.id}
						setLike={dragon.setLike}
						likes={dragon.likes}
						isLiked={dragon.isLiked}
						canUserManageDragon={canUserManageDragon}
					/>
					{canUserManageDragon && !dragon.isLockedByTransaction && (
						<DragonManagement
							status={dragon.status}
							putToSell={dragonPage.putToSell}
							putToSiring={dragonPage.putToSiring}
							giftDragon={dragonGifting.openGiftModal}
							findAPair={dragonPage.findAPair}
							type={dragon.type}
						/>
					)}
					<div className={style.likeShareContainer}>
						<LikeShare
							id={dragon.id}
							likes={dragon.likes}
							isLiked={dragon.isLiked}
							setLike={dragon.setLike}
							openShare={share.openShare}
						/>
					</div>
					{dragon.status === EDragonStatus.Selling &&
						dragon.price &&
						dragon.priceSettings && (
							<DragonChart
								title={langService.getTranslationByPath('dragon', 'buyNowPrice')}
								chartColor={EChartColors.Yellow}
								startTime={dragon.priceSettings.timestampAddedAt}
								duration={dragon.priceSettings.priceChange_period}
								startPrice={dragon.priceSettings.startingPrice}
								endPrice={dragon.priceSettings.finalPrice}
								price={dragon.price}
								shouldShowIssueMessage={
									dragon.transactionState === EAsyncState.ERROR
								}
								actionBlockContent={
									!dragon.isLockedByTransaction ? (
										canUserManageDragon ? (
											<CancelSell
												transactionState={
													controller.sellDragon.transactionState
												}
												onClick={() =>
													controller.sellDragon.withdrawFromSale(
														dragon.id
													)
												}
											/>
										) : (
											<BuyWithETH
												transactionState={dragon.transactionState}
												onClick={() => dragon.price && dragon.buyDragon()}
											/>
										)
									) : (
										<Pending />
									)
								}
							/>
						)}
					{dragon.status === EDragonStatus.Siring &&
						dragon.price &&
						dragon.priceSettings && (
							<DragonChart
								title={langService.getTranslationByPath('dragon', 'breedNowPrice')}
								chartColor={EChartColors.Violet}
								startTime={dragon.priceSettings.timestampAddedAt}
								duration={dragon.priceSettings.priceChange_period}
								startPrice={dragon.priceSettings.startingPrice}
								endPrice={dragon.priceSettings.finalPrice}
								price={dragon.price}
								actionBlockContent={
									!dragon.isLockedByTransaction ? (
										canUserManageDragon ? (
											<CancelBreed
												transactionState={
													controller.putForSiring.transactionState
												}
												isLockedByTransaction={dragon.isLockedByTransaction}
												onClick={() =>
													dragon.id &&
													controller.putForSiring.withdrawFromSiring(
														dragon.id
													)
												}
											/>
										) : (
											<BreedWithETH
												selectMyBreedDragon={dragonPage.selectMyBreedDragon}
											/>
										)
									) : (
										<Pending />
									)
								}
							/>
						)}
					<DragonBio
						biography={dragon.biography}
						birthDate={dragon.birthDate}
						owner={dragon.owner}
						canUserManageDragon={canUserManageDragon}
					/>

					<DragonAttributes genome={dragon.genome} />

					{dragon.father && dragon.mother && (
						<DragonParents father={dragon.father} mother={dragon.mother} />
					)}

					{dragonPage.childrenListController &&
						dragonPage.childrenListController?.dragons.length > 0 && <DragonChildren />}

					{!canUserManageDragon && (
						<div className={style.report}>
							<Button
								onClick={dragonPage.openReportModal}
								classNames={[style.reportButton]}
								icon={{
									component: <WarningIcon fill={'#97979B'} />,
									side: 'left',
									gap: 6,
								}}
								elevation={false}
							>
								{langService.getTranslationByPath('dragon', 'reportDragon')}
							</Button>
						</div>
					)}
				</div>
			</ContentLayout>
		</ConstrainedBox>
	);
});
