import React, { useCallback, useMemo } from 'react';
import { observer } from 'mobx-react-lite';
import Lottie from 'react-lottie-player';

import styles from 'components/pages/breedDragon/BreedDragon.module.scss';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { controller } from 'controllers/RootController';
import { langService } from 'services/LangService';
import { ERoute } from 'enum/route';
import { DragonPair } from 'components/common/DragonPair/DragonPair';
import { PageTitle } from 'components/common/PageTitle/PageTitle';
import { EDragonParent } from 'enum/dragonList';
import { EstimationGrid } from 'components/common/EstimationGrid/EstimationGrid';
import { Button } from 'components/common/buttons/Button/Button';
import { EAsyncState } from 'enum/async';
import { ContentLayout } from 'components/layout/contentLayout/ContentLayout';
import hearts from 'static/lottie/breed_hearts.json';

export const BreedDragon: React.FC = observer(() => {
	const {
		myDragon,
		breedDragon,
		myDragonPick,
		breedDragonPick,
		birthingFee,
		transactionFee,
		breedDragons,
		isDragonsPicked,
		transactionState,
		getBreedingCost,
	} = controller.breedDragon;

	const getDragonPairProps = useCallback(() => {
		return {
			dragons: {
				firstDragon: myDragon,
				secondDragon: breedDragon,
			},
			handlers: {
				onPickDragonFirst: myDragonPick,
				onPickDragonSecond: breedDragonPick,
			},
			options: {
				firstDragonParent: EDragonParent.FATHER,
				secondDragonParent: EDragonParent.MOTHER,
				showUsersInfo: false,
				isAlternativeType: true,
			},
		};
	}, [myDragon, breedDragon, myDragonPick, breedDragonPick]);

	const feeUnits = useMemo(
		() => [
			{
				key: '1',
				value: birthingFee || 0,
				label: langService.getTranslationByPath('breed', 'birthingFee'),
			},
			{
				key: '2',
				value: transactionFee || 0,
				label: langService.getTranslationByPath('breed', 'transactionFee'),
			},
		],
		[birthingFee, transactionFee]
	);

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
					{ text: langService.getTranslationByPath('breed', 'title') },
				]}
			>
				<PageTitle
					title={langService.getTranslationByPath('breed', 'title')}
					subtitle={langService.getTranslationByPath('breed', 'willBeParents')}
				/>
				<section className={styles.contentWrapper}>
					<DragonPair
						icon={
							<Lottie style={{ width: '180px' }} loop animationData={hearts} play />
						}
						{...getDragonPairProps()}
					/>

					{isDragonsPicked && (
						<EstimationGrid
							feeUnits={feeUnits}
							actionArea={
								<div className={styles.estimationActions}>
									<Button
										classNames={[styles.estimationBtn]}
										onClick={breedDragons}
										onMouseEnter={getBreedingCost}
										buttonType="void"
										size="medium"
										icon
										fullWidth
										fullHeight
										disabled={transactionState === EAsyncState.PENDING}
										isLoading={transactionState === EAsyncState.PENDING}
									>
										{langService.getTranslationByPath('breed', 'action')}
									</Button>
								</div>
							}
						/>
					)}
				</section>
			</ContentLayout>
		</ConstrainedBox>
	);
});
