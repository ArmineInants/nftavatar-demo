import React, { useCallback, useMemo } from 'react';
import { observer } from 'mobx-react-lite';
import cx from 'classnames';
import Lottie from 'react-lottie-player';

import { formatSec } from 'utils/formatDate';

import { controller } from 'controllers/RootController';

import { Button } from 'components/common/buttons/Button/Button';
import { DragonPair } from 'components/common/DragonPair/DragonPair';
import { EstimationGrid } from 'components/common/EstimationGrid/EstimationGrid';
import { PageTitle } from 'components/common/PageTitle/PageTitle';
import { Steps } from 'components/common/Steps/Steps';
// import { FightCloudIcon } from 'components/common/icons/FightCloud';

import { FIGHT_PREPARING_MESSAGES } from 'constants/battleRequests';

import { langService } from 'services/LangService';

import styles from 'components/pages/fightPreparing/FightPreparing.module.scss';
import { AwardCard } from './components/AwardCard';
import { Warning } from 'components/common/Warning/Warning';
import battle_icon from 'static/lottie/battle_icon.json';

const STEPS = [
	{
		name: 'Choose dragons',
		isCurrent: true,
	},
	{
		name: 'Submit your request',
	},
	{
		name: "Opponent's payment",
	},
	{
		name: 'Payment from you',
	},
	{
		name: 'The battle',
	},
];

export const FightPreparing: React.FC = observer(() => {
	const {
		activeBattleRequest,
		showDragonsByUser,
		showDragonsByOpponents,
		pickedDragonFighters,
		fightFee,
		initCallToFight,
		showTimer,
		isDragonsPicked,
	} = controller.battleRequests;

	const getDragonPairProps = useCallback(() => {
		if (activeBattleRequest) {
			return {
				dragons: {
					firstDragon: activeBattleRequest?.entity?.dragons?.attacker,
					secondDragon: activeBattleRequest?.entity?.dragons?.defender,
				},
			};
		}

		return {
			dragons: {
				firstDragon: pickedDragonFighters.opponentDragon,
				secondDragon: pickedDragonFighters.userDragon,
			},
			handlers: {
				onPickDragonFirst: showDragonsByOpponents,
				onPickDragonSecond: showDragonsByUser,
			},
			options: {
				firstTitle: langService.getTranslationByPath('dragon', 'selectOpponent'),
				firstChangeTitle: langService.getTranslationByPath(
					'dragon',
					'dragonOpponentChange',
					'title'
				),
				showUsersInfo: true,
			},
		};
	}, [
		activeBattleRequest,
		pickedDragonFighters.opponentDragon,
		pickedDragonFighters.userDragon,
		showDragonsByOpponents,
		showDragonsByUser,
	]);

	const feeUnits = useMemo(
		() => [
			{
				key: '1',
				value: fightFee?.fight || 0,
				label: langService.getTranslationByPath('fight', 'fightFee'),
			},
			{
				key: '2',
				value: fightFee?.transaction || 0,
				label: langService.getTranslationByPath('fight', 'transactionFee'),
			},
		],
		[fightFee]
	);

	const showEstimation = () => {
		return isDragonsPicked || activeBattleRequest;
	};

	return (
		<div>
			<Steps steps={STEPS} />
			<PageTitle
				title={langService.getTranslationByPath('pages', 'fightPreparing', 'title')}
				subtitle={langService.getTranslationByPath('fight', 'prepareToFight')}
			/>
			<section className={styles.contentWrapper}>
				<DragonPair
					icon={
						<Lottie style={{ width: '180px' }} loop animationData={battle_icon} play />
					}
					{...getDragonPairProps()}
				/>

				<AwardCard />

				{showEstimation() && (
					<EstimationGrid
						feeUnits={feeUnits}
						actionArea={
							<div className={styles.estimationActions}>
								<Button
									classNames={[styles.estimationBtn]}
									isLoading={Boolean(activeBattleRequest)}
									loadingSettings={{
										addonAfter: (
											<>
												{showTimer && (
													<span>
														{formatSec(
															activeBattleRequest?.timer
																.currentTick || 0
														)}
													</span>
												)}
											</>
										),
									}}
									buttonType={'void'}
									size={'medium'}
									icon
									fullWidth
									fullHeight
									onClick={() => {
										initCallToFight(
											pickedDragonFighters.opponentDragon?.id,
											pickedDragonFighters.userDragon?.id
										);
									}}
								>
									{langService.getTranslationByPath('fight', 'startFight')}
								</Button>
							</div>
						}
					/>
				)}

				<Warning>
					As soon as the opponent accepts the request, you will definitely need to pay,
					otherwise there will be a technical defeat.
				</Warning>

				{activeBattleRequest && (
					<span className={cx('body-medium-font', styles.preparingStatus)}>
						{FIGHT_PREPARING_MESSAGES[activeBattleRequest.state]}
					</span>
				)}
			</section>
		</div>
	);
});
