import { makeAutoObservable } from 'mobx';
import { IBattle } from 'interfaces/Battle';

export class BattleModalController {
	isOpenedBattleModal = false;

	pickedBattle?: IBattle;
	handleBattleFinish?: () => void;

	constructor() {
		makeAutoObservable(this);
	}

	reset = (): void => {
		this.pickedBattle = undefined;
		this.handleBattleFinish = undefined;
	};

	openBattleModal = (battle: IBattle, onBattleFinish?: () => void): void => {
		this.isOpenedBattleModal = true;
		this.handleBattleFinish = onBattleFinish;
		this.pickedBattle = battle;
	};

	closeBattleModal = (): void => {
		this.isOpenedBattleModal = false;
		this.handleBattleFinish?.();
		this.reset();
	};
}
