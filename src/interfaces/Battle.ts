import { EFightPreparingState } from 'enum/battleRequests';

import { TimerController } from 'controllers/util/TimerController';
import { Dragon } from 'models/dragon/Dragon';

export interface IBattle {
	fightId: string;
	dragons: {
		attacker: Dragon;
		defender: Dragon;
	};
	status: 'fightPending' | 'transactionPending' | 'transactionError' | 'fightResults';
	createdAt: number;
	updatedAt: number;
	attackerStatus: 'accepting' | 'paying' | 'pending' | 'error' | 'accepted';
	defenderStatus: 'accepting' | 'paying' | 'pending' | 'error' | 'accepted';
	txHash: string | null;
	fightHash: string | null;
	rewardType: 'dragon' | 'eth';
	reward: string;
	winnerId: string | null;
}

export interface IPickedDragonFighters {
	userDragon: Dragon | null;
	opponentDragon: Dragon | null;
}

export type IBattleRequestMode = 'invite' | 'call';

export interface IActiveBattleRequestProps {
	entity: IBattle;
	timer: TimerController;
	state: EFightPreparingState;
	mode: IBattleRequestMode;
}

export interface IFightFeeProps {
	fight: number;
	transaction: number;
}
