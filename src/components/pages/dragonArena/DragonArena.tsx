import React, { useMemo } from 'react';

import style from 'components/pages/dragonArena/DragonArena.module.scss';
import { langService } from 'services/LangService';
import { DragonListCard } from 'components/dragon/DragonListCard/DragonListCard';
import { EDragonSmartListTheme } from 'enum/dragonList';
import { EstimationGrid } from 'components/common/EstimationGrid/EstimationGrid';
import { controller } from 'controllers/RootController';
import { ERoute } from 'enum/route';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { ContentLayout } from 'components/layout/contentLayout/ContentLayout';
import { PageTitle } from 'components/common/PageTitle/PageTitle';
import { Button } from 'components/common/buttons/Button/Button';
import { EAsyncState } from 'enum/async';
import { observer } from 'mobx-react-lite';

export const DragonArena: React.FC = observer(() => {
	const { dragon, transactionFee, transactionState, pageTitle, pageButtonText, buttonAction } =
		controller.dragonArena;

	const feeUnits = useMemo(
		() => [
			{
				key: '1',
				value: transactionFee || 0,
				label: langService.getTranslationByPath('breed', 'transactionFee'),
			},
		],
		[transactionFee]
	);

	if (!dragon?.id) return <></>;

	return (
		<ConstrainedBox>
			<ContentLayout
				breadcrumbs={[
					{
						link: ERoute.Main,
						text: langService.getTranslationByPath('pages', 'main', 'title'),
					},
					{
						link: ERoute.Arena,
						text: langService.getTranslationByPath('pages', 'arena', 'title'),
					},
					{ text: pageTitle },
				]}
			>
				<PageTitle title={pageTitle} />
				<section className={style.contentWrapper}>
					<div className={style.dragonWrapper}>
						<DragonListCard
							dragon={dragon}
							theme={EDragonSmartListTheme.MINI}
							isIdShown
							isActionHidden
							isFightSelect
							isShowBattleWins
						/>
					</div>
					<EstimationGrid
						feeUnits={feeUnits}
						actionArea={
							<div className={style.estimationActions}>
								<Button
									classNames={[style.estimationBtn]}
									onClick={buttonAction}
									buttonType="void"
									size="medium"
									icon
									fullWidth
									fullHeight
									disabled={transactionState === EAsyncState.PENDING}
									isLoading={transactionState === EAsyncState.PENDING}
								>
									{pageButtonText}
								</Button>
							</div>
						}
					/>
				</section>
			</ContentLayout>
		</ConstrainedBox>
	);
});
