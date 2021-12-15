import { IBattleRequestMode } from 'interfaces/Battle';
import { EFightPreparingState } from 'enum/battleRequests';

export function isBattleRequestModeCall(mode?: IBattleRequestMode): boolean {
	return mode === 'call';
}
export function isBattleRequestModeInvite(mode?: IBattleRequestMode): boolean {
	return mode === 'invite';
}

export function isBattleRequestStatePurchase(state?: EFightPreparingState): boolean {
	return EFightPreparingState.Purchase === state;
}
export function isBattleRequestStateComplete(state?: EFightPreparingState): boolean {
	return EFightPreparingState.Completed === state;
}
