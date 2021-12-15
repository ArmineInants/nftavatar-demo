import cx from 'classnames';
import { observer } from 'mobx-react-lite';

import style from 'components/pages/sellDragon/SellDragon.module.scss';

import { DragonCard } from 'components/pages/dragon/DragonCard/DragonCard';

import { controller } from 'controllers/RootController';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { ContentLayout } from 'components/layout/contentLayout/ContentLayout';

import { SellInput } from 'components/common/inputs/SellInput/SellInput';
import { Button } from 'components/common/buttons/Button/Button';
import { ThreeLinesIcon } from 'components/common/icons/ThreeLinesIcon';

import { ReactComponent as CalendarIcon } from 'static/icons/CalendarIcon.svg';

import { langService } from 'services/LangService';

import { ERoute } from 'enum/route';
import { EEntityType } from 'enum/entity';
import { EAsyncState } from 'enum/async';

import { getEntityUrl } from 'utils/url';

export const SellDragon = observer(() => {
	const { sellDragon } = controller;

	const { dragonId } = sellDragon;

	if (!dragonId) {
		return null;
	}

	const dragon = controller.getDragonFromStore(dragonId);

	if (!dragon || !dragon.isUsersDragon()) {
		return null;
	}

	const { startPrice, endPrice, duration, form, putForSale, transactionState } =
		controller.sellDragon;
	const formError =
		!form.formValidationState.startPrice ||
		!form.formValidationState.endPrice ||
		!form.formValidationState.duration;

	return (
		<ConstrainedBox>
			<ContentLayout
				breadcrumbs={[
					{
						link: ERoute.Main,
						text: langService.getTranslationByPath('pages', 'main', 'title'),
					},
					{
						link: ERoute.Cabinet,
						text: langService.getTranslationByPath('common', 'myDragons'),
					},
					{
						link: getEntityUrl(EEntityType.DRAGON, dragon.id),
						text: dragon.name || '',
					},
					{ text: langService.getTranslationByPath('common', 'sell') },
				]}
			>
				<div className={style.sellDragonWrapper}>
					<DragonCard
						genesCount={dragon.genesCount}
						name={dragon.name}
						battleWinsAmount={dragon.battleWinsAmount}
						image={dragon.image}
						type={dragon.type}
						status={dragon.status}
						totalBreed={dragon.totalBreed}
						totalEarned={dragon.totalBreed}
					/>
					<h1 className={cx('headline-small-font', style.sellDragonTittle)}>
						{langService.getTranslationByPath('common', 'sell')}
					</h1>
					<span className={cx('body-medium-font', 'mist-font-color', style.biography)}>
						{dragon.biography}
					</span>
					<div
						className={style.sellInputsContainer}
						id={'sell_dragon_sell_inputs_container'}
					>
						<SellInput
							className={style.startPrice}
							label={langService.getTranslationByPath('sell', 'startPrice', 'label')}
							value={startPrice}
							setValue={form.changeDraftStartPrice}
							icon={<ThreeLinesIcon />}
							step={0.001}
							min={0}
							additionalText={'ETH'}
							tooltip={{
								title: langService.getTranslationByPath(
									'sell',
									'startPrice',
									'tooltip',
									'title'
								),
								text: langService.getTranslationByPath(
									'sell',
									'startPrice',
									'tooltip',
									'text'
								),
							}}
							error={!form.formValidationState.startPrice}
							errorLabel={langService.getTranslationByPath(
								'sell',
								'startPrice',
								'errorLabel'
							)}
						/>
						<SellInput
							className={style.endPrice}
							label={langService.getTranslationByPath('sell', 'endPrice', 'label')}
							value={endPrice}
							setValue={form.changeDraftEndPrice}
							icon={<ThreeLinesIcon />}
							step={0.001}
							min={0}
							additionalText={'ETH'}
							tooltip={{
								title: langService.getTranslationByPath(
									'sell',
									'endPrice',
									'tooltip',
									'title'
								),
								text: langService.getTranslationByPath(
									'sell',
									'endPrice',
									'tooltip',
									'text'
								),
							}}
							error={!form.formValidationState.endPrice}
							errorLabel={langService.getTranslationByPath(
								'sell',
								'endPrice',
								'errorLabel'
							)}
						/>
						<SellInput
							className={style.duration}
							label={langService.getTranslationByPath('sell', 'duration', 'label')}
							value={duration}
							setValue={form.changeDraftDuration}
							icon={<CalendarIcon fill={'#7742EE'} />}
							step={0.5}
							min={0}
							additionalText={'Days'}
							tooltip={{
								title: langService.getTranslationByPath(
									'sell',
									'duration',
									'tooltip',
									'title'
								),
								text: langService.getTranslationByPath(
									'sell',
									'duration',
									'tooltip',
									'text'
								),
							}}
							error={!form.formValidationState.duration}
							errorLabel={langService.getTranslationByPath(
								'sell',
								'duration',
								'errorLabel'
							)}
						/>
					</div>
					<div className={style.buttons}>
						<div className={style.cancelButton}>
							<Button to={`/dragon/${dragon.id}`} fullWidth size={'medium'}>
								{langService.getTranslationByPath('common', 'cancel')}
							</Button>
						</div>

						<div className={style.confirmButton}>
							<Button
								fullWidth
								onClick={async () => dragon.id && putForSale(dragon.id)}
								disabled={transactionState === EAsyncState.PENDING || formError}
								buttonType={'void'}
								size={'medium'}
								isLoading={transactionState === EAsyncState.PENDING}
							>
								{langService.getTranslationByPath('common', 'confirm')}
							</Button>
						</div>
					</div>
				</div>
			</ContentLayout>
		</ConstrainedBox>
	);
});
