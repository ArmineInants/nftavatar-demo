import { makeAutoObservable } from 'mobx';
import { RootController } from 'controllers/RootController';
import { apiController } from 'controllers/ApiController';
import { DragonListController } from 'controllers/dragon/DragonListController';
import { EDragonStatus } from 'enum/DragonStatus';
import { ArenaActiveBattlesController } from 'controllers/arena/ArenaActiveBattlesController';
import { EDragonListType, EDragonSort, IDragon } from 'interfaces/Dragon';
import { ERoute } from 'enum/route';
import { langService } from 'services/LangService';
import { EAsyncState } from 'enum/async';

const COMMON_DRAGON_LIST_PARAMS = {
	page: 1,
	limit: 6,
	status: [EDragonStatus.InArena],
};

const MY_DRAGON_LIST_PARAMS = {
	page: 1,
	limit: 7,
	status: [EDragonStatus.InArena],
};

export class ArenaController {
	root: RootController;

	battlesList: ArenaActiveBattlesController;
	currentTab: 'battles' | 'requests' = 'battles';

	dragonListUser?: DragonListController;
	dragonListCommon?: DragonListController;
	pickedDragon: string | null = null;

	isOpenedPutToArenaModal = false;
	isOpenedGoToMarketModal = false;
	isOpenedNoDragonsModal = false;
	putToArenaModalStatus: 'pending' | 'success' | 'error' | null = null;

	isOpenedActiveRequestsModal = false;

	constructor(root: RootController) {
		this.root = root;

		this.battlesList = new ArenaActiveBattlesController();

		makeAutoObservable(this);
	}

	onArrive(): void {
		this.dragonListUser = new DragonListController({
			root: this.root,
			params: {
				...MY_DRAGON_LIST_PARAMS,
				owner: this.root.currentUser.walletId || undefined,
			},
		});

		this.dragonListCommon = new DragonListController({
			root: this.root,
			params: {
				...COMMON_DRAGON_LIST_PARAMS,
				notOwnedBy: this.root.currentUser.walletId || undefined,
			},
		});
		this.dragonListUser
			?.load()
			.then(() => this.root.battleRequests.setRequestsForUserDragonsOnArena());

		this.dragonListCommon?.load();
		this.dragonListCommon?.setDragonListUpdateInterval();

		this.battlesList.updateBattles();
		this.battlesList.setBattlesInterval();
	}

	onLeave(): void {
		this.dragonListCommon?.clearDragonListUpdateInterval();
		this.battlesList.clearBattlesInterval();
		this.currentTab = 'battles';
	}

	showNoArenaDragonsByUser = async (): Promise<void> => {
		try {
			const userDragonList = this.root.currentUser.dragonListController;
			if (
				userDragonList?.dragons.length === 0 &&
				(userDragonList.state === EAsyncState.SUCCESS ||
					userDragonList.state === EAsyncState.ERROR)
			) {
				this.openNoDragonsModal();
				return;
			}
			this.pickedDragon = await this.root.dragonInventory.pickDragon({
				paramsOverride: {
					status: [EDragonStatus.None],
					sortBy: EDragonSort.TYPE,
				},
				modalOptions: {
					description: langService.getTranslationByPath(
						'dragon',
						'fight',
						'selectMyFightersDescription'
					),
					isGoalVisible: false,
					dragonListType: EDragonListType.ARENA_PICK_DRAGONS,
					isPreviewOnDragonClick: true,
					isFightDragonSelect: true,
					isBirthdayVisible: false,
					isPriceVisible: false,
				},
			});
			this.root.dragonInventory.closeInventory();
			this.root.router.changePage(`/arena/dragon/${this.pickedDragon}`);
		} catch (err) {}
	};

	showAllDragonsOnArenaByUser = async (): Promise<void> => {
		const allUserDragonsList = new DragonListController({
			root: this.root,
			params: {
				status: [EDragonStatus.None],
				owner: this.root.currentUser.walletId || undefined,
			},
		});

		await allUserDragonsList.load();

		if (allUserDragonsList.dragons.length === 0) {
			this.openGoToMarketModal();
			return;
		}

		try {
			this.pickedDragon = await this.root.dragonInventory.pickDragon({
				paramsOverride: {
					status: [EDragonStatus.InArena],
					sortBy: EDragonSort.TYPE,
				},
				modalOptions: {
					description: langService.getTranslationByPath(
						'dragon',
						'fight',
						'selectMyFightersDescription'
					),
					isGoalVisible: false,
					dragonListType: EDragonListType.ARENA_PICK_DRAGONS,
					isPreviewOnDragonClick: true,
					isFightDragonSelect: true,
					isBirthdayVisible: false,
					isPriceVisible: false,
				},
			});

			this.root.battleRequests.loadDragon(this.pickedDragon);
			this.root.router.changePage(ERoute.ArenaFightPreparing);
		} catch (err) {}
	};

	getUserDragonsOnArenaById = (id: string): IDragon | null => {
		return this.dragonListUser?.dragons.find((dragon) => dragon.id === id) || null;
	};

	putDragonToArena = async (): Promise<void> => {
		if (!this.pickedDragon) return;

		await apiController.putDragonToArena(this.pickedDragon);

		this.pickedDragon = null;
		this.closePutToArenaModal();

		this.root.toast.makeToast(langService.getTranslationByPath('dragon', 'addedToArena'));
	};

	switchTab = (value: 'battles' | 'requests'): void => {
		this.currentTab = value;
	};

	openPutToArenaModal = (): void => {
		this.isOpenedPutToArenaModal = true;
	};

	closePutToArenaModal = (): void => {
		this.isOpenedPutToArenaModal = false;
	};

	openGoToMarketModal = (): void => {
		this.isOpenedGoToMarketModal = true;
	};

	closeGoToMarketModal = (): void => {
		this.isOpenedGoToMarketModal = false;
	};

	openNoDragonsModal = (): void => {
		this.isOpenedNoDragonsModal = true;
	};

	closeNoDragonsModal = (): void => {
		this.isOpenedNoDragonsModal = false;
	};

	openActiveRequestsModal = (): void => {
		this.isOpenedActiveRequestsModal = true;
	};

	closeActiveRequestsModal = (): void => {
		this.isOpenedActiveRequestsModal = false;
	};
}
