import { RootController } from 'controllers/RootController';
import { makeAutoObservable } from 'mobx';
import { EAsyncState } from 'enum/async';
import { apiController } from 'controllers/ApiController';
import { Dragon } from 'models/dragon/Dragon';
import { commonNetworkError } from 'utils/errorHandler';

export class FightController {
	root: RootController;
	opponent = {
		name: '',
		dragonName: '',
		avatarId: 0,
	};
	myDragon?: Dragon;
	opponentsDragon?: Dragon;
	transactionState: EAsyncState = EAsyncState.IDLE;

	constructor(root: RootController) {
		this.root = root;

		makeAutoObservable(this);
	}

	selectMyDragon = async (dragonId: string): Promise<void> => {
		try {
			const dragon: any = await apiController.getDragonSelf(dragonId);
			if (!dragon) {
				throw new Error('Dragon not found');
			}
			this.myDragon = dragon.data.result;
		} catch (e) {
			commonNetworkError(e);
		}
	};

	selectOpponentsDragon = async (dragonId: string): Promise<void> => {
		try {
			const dragon: any = await apiController.getDragonSelf(dragonId);
			if (!dragon) {
				throw new Error('Dragon not found');
			}
			this.opponentsDragon = dragon.data.result;
		} catch (e) {
			commonNetworkError(e);
		}
	};

	loadOpponent = async (walletId: string) => {
		try {
			const user = await apiController.getUserInfoByWalletId(walletId);
			this.opponent.avatarId = user.data.avatarId;
			this.opponent.name = user.data.nickname;
		} catch (e) {
			commonNetworkError(e);
		}
	};
}
