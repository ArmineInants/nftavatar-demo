import { makeAutoObservable } from 'mobx';
import { apiController } from 'controllers/ApiController';
import { IBattle } from 'interfaces/Battle';
import { EAsyncState } from 'enum/async';

const ACTIVE_BATTLES_LIMIT = 100;

export class ArenaActiveBattlesController {
	currentBattles: IBattle[] = [];
	battleUpdateInterval: ReturnType<typeof setInterval> | null = null;
	state: EAsyncState = EAsyncState.PENDING;

	isOpenedActiveBattlesModal = false;

	constructor() {
		makeAutoObservable(this);
	}

	loadBattles = async (): Promise<any[]> => {
		const response = await apiController.getCurrentBattles(ACTIVE_BATTLES_LIMIT);
		return response.data.items;
	};

	updateBattles = async (): Promise<void> => {
		this.state = EAsyncState.PENDING;

		try {
			const fetchedBattles = await this.loadBattles();

			this.state = EAsyncState.SUCCESS;

			if (!this.currentBattles.length) {
				this.currentBattles = fetchedBattles;
				return;
			}

			const newBattles = fetchedBattles.filter(
				(fetchedBattle: any) =>
					!this.currentBattles.some(
						(storedBattle) => storedBattle.fightId === fetchedBattle.fightId
					)
			);

			this.currentBattles = [...newBattles, ...this.currentBattles].slice(
				0,
				ACTIVE_BATTLES_LIMIT
			);
		} catch {
			this.currentBattles = [];
			this.state = EAsyncState.ERROR;
		}
	};

	setBattlesInterval = (): void => {
		this.battleUpdateInterval = setInterval(() => {
			this.updateBattles();
		}, 60000);
	};

	clearBattlesInterval = (): void => {
		this.battleUpdateInterval && clearInterval(this.battleUpdateInterval);
	};

	openActiveBattlesModal = (): void => {
		this.isOpenedActiveBattlesModal = true;
	};

	closeActiveBattlesModal = (): void => {
		this.isOpenedActiveBattlesModal = false;
	};
}
