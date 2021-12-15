import React from 'react';
import cx from 'classnames';

import style from 'components/pages/putForSiring/PutForSiring.module.scss';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { DragonCard } from 'components/pages/dragon/DragonCard/DragonCard';
import { SellInput } from 'components/common/inputs/SellInput/SellInput';
import { Button } from 'components/common/buttons/Button/Button';
import { EAsyncState } from 'enum/async';
import { controller } from 'controllers/RootController';
import { ThreeLinesIcon } from 'components/common/icons/ThreeLinesIcon';
import { ReactComponent as CalendarIcon } from 'static/icons/CalendarIcon.svg';
import { observer } from 'mobx-react-lite';
import { langService } from 'services/LangService';
import { ContentLayout } from 'components/layout/contentLayout/ContentLayout';
import { ERoute } from 'enum/route';
import { getEntityUrl } from 'utils/url';
import { EEntityType } from 'enum/entity';

export const PutForSiring: React.FC = observer(() => {
	const { putForSiring: putForSiringController } = controller;

	const { dragonId } = putForSiringController;

	if (!dragonId) {
		return null;
	}

	const dragon = controller.getDragonFromStore(dragonId);

	if (!dragon || !dragon.isUsersDragon()) {
		return null;
	}

	const { startPrice, endPrice, duration, form, putForSiring, transactionState } =
		putForSiringController;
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
					{ text: langService.getTranslationByPath('dragon', 'sireHeader') },
				]}
			>
				<div className={style.putForSiringDragonWrapper}>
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
					<h1 className={cx('headline-small-font', style.putForSiringDragonTittle)}>
						{langService.getTranslationByPath('dragon', 'sireHeader')}
					</h1>
					<p className={cx('body-medium-font', 'mist-font-color', style.biography)}>
						{dragon.biography}
					</p>
					<div
						className={style.sellInputsContainer}
						id={'put_for_siring_sell_inputs_container'}
					>
						<SellInput
							className={style.startPrice}
							label={langService.getTranslationByPath(
								'putForSiring',
								'startPrice',
								'label'
							)}
							value={startPrice}
							setValue={form.changeDraftStartPrice}
							icon={<ThreeLinesIcon />}
							step={0.001}
							min={0}
							additionalText={'ETH'}
							tooltip={{
								title: langService.getTranslationByPath(
									'putForSiring',
									'startPrice',
									'tooltip',
									'title'
								),
								text: langService.getTranslationByPath(
									'putForSiring',
									'startPrice',
									'tooltip',
									'text'
								),
							}}
							error={!form.formValidationState.startPrice}
							errorLabel={langService.getTranslationByPath(
								'putForSiring',
								'startPrice',
								'errorLabel'
							)}
						/>
						<SellInput
							className={style.endPrice}
							label={langService.getTranslationByPath(
								'putForSiring',
								'endPrice',
								'label'
							)}
							value={endPrice}
							setValue={form.changeDraftEndPrice}
							icon={<ThreeLinesIcon />}
							step={0.001}
							min={0}
							additionalText={'ETH'}
							tooltip={{
								title: langService.getTranslationByPath(
									'putForSiring',
									'endPrice',
									'tooltip',
									'title'
								),
								text: langService.getTranslationByPath(
									'putForSiring',
									'endPrice',
									'tooltip',
									'text'
								),
							}}
							error={!form.formValidationState.endPrice}
							errorLabel={langService.getTranslationByPath(
								'putForSiring',
								'endPrice',
								'errorLabel'
							)}
						/>
						<SellInput
							className={style.duration}
							label={langService.getTranslationByPath(
								'putForSiring',
								'duration',
								'label'
							)}
							value={duration}
							setValue={form.changeDraftDuration}
							icon={<CalendarIcon fill={'#7742EE'} />}
							step={0.5}
							min={0}
							additionalText={'Days'}
							tooltip={{
								title: langService.getTranslationByPath(
									'putForSiring',
									'duration',
									'tooltip',
									'title'
								),
								text: langService.getTranslationByPath(
									'putForSiring',
									'duration',
									'tooltip',
									'text'
								),
							}}
							error={!form.formValidationState.duration}
							errorLabel={langService.getTranslationByPath(
								'putForSiring',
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
								size={'medium'}
								buttonType={'void'}
								onClick={async () => dragon.id && putForSiring(dragon.id)}
								disabled={transactionState === EAsyncState.PENDING || formError}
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
