import { EFightPreparingState } from 'enum/battleRequests';
import { EDragonListType } from 'interfaces/Dragon';
import { langService } from 'services/LangService';

export const battleRequestModalOptions = {
	byUser: {
		title: langService.getTranslationByPath('dragon', 'fight', 'selectMyDragon'),
		description: langService.getTranslationByPath(
			'dragon',
			'fight',
			'selectMyFightersDescription'
		),
		isGoalVisible: false,
		dragonListType: EDragonListType.ARENA_PICK_DRAGONS,
		isPreviewOnDragonClick: true,
		isFightDragonSelect: true,
	},
	byOpponent: {
		title: langService.getTranslationByPath('dragon', 'fight', 'selectDragon'),
		description: langService.getTranslationByPath(
			'dragon',
			'fight',
			'selectOpponenDescription'
		),
		isGoalVisible: false,
		dragonListType: EDragonListType.ARENA_PICK_DRAGONS,
		isPreviewOnDragonClick: true,
	},
};

export const PICKED_DRAGONS_DEFAULT = {
	userDragon: null,
	opponentDragon: null,
};

export const FIGHT_PREPARING_MESSAGES: { [key in EFightPreparingState]: string } = {
	[EFightPreparingState.PendingAccept]: 'Ожидаем подтверждения от противника',
	[EFightPreparingState.PendingPayment]: 'Ожидаем оплату от противника',
	[EFightPreparingState.Purchase]: 'Ожидаем оплату от вас',
	[EFightPreparingState.Initial]: '',
	[EFightPreparingState.Error]: '',
	[EFightPreparingState.Completed]: '',
};
