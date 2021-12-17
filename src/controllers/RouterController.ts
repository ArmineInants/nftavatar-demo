import { customHistory } from 'utils/history';
import { Location } from 'history';
import { controller, RootController } from 'controllers/RootController';
import { ERoute } from 'enum/route';
import { match, matchPath } from 'react-router-dom';
import { DragonListController } from 'controllers/dragon/DragonListController';
import { makeAutoObservable } from 'mobx';
// import { dragonsLimit } from 'constants/layout';
// import { EDragonStatus } from 'enum/DragonStatus';
// import { getAccessToken } from 'axios-jwt';
import { IParamsResult } from 'interfaces/Navigation';

import { DragonPageController } from './dragon/DragonPageController';
// import { DragonEggPageController } from 'controllers/dragonEgg/DragonEggPageController';

enum EPageListenerTypes {
	OnArrive = 'onPageArrive',
	OnLeave = 'onPageLeave',
}

type IMatchResult = match<{ id: string; dragonId?: string }> | null;

type IPageListener = (match: IMatchResult, params: IParamsResult) => void;

type IPageListeners = {
	[k in ERoute]?: {
		[key in EPageListenerTypes]?: IPageListener;
	};
};

const getPageListeners = (root: RootController): IPageListeners => ({
	[ERoute.CabinetTransactions]: {
		onPageArrive: async () => {
			await root.transactions.getTransactionsByPaginate(1);
			await root.transactions.clearTransactions();
		},
		// onPageLeave: () => {
		// 	root.onboarding.endTour();
		// },
	},
	[ERoute.CabinetSettings]: {
		onPageLeave: () => {
			root.settings.resetFormToDefault();
			// root.onboarding.endTour();
		},
	},
	[ERoute.User]: {
		onPageArrive: async (match: IMatchResult) => {
			root.router.changePage(ERoute.Main);
			if (match?.params.id) {
				await root.userProfile.getUserInfoByWalletId(match.params.id);

				// TODO: Раскомментить когда будут листы драконов
				// const goalFilterOtherValues = [EDragonStatus.None, EDragonStatus.InArena];
				// if (root.currentUser.walletId === root.userProfile.walletId)
				// 	goalFilterOtherValues.push(EDragonStatus.Egg);

				// TODO: Раскомментить когда будут листы драконов
				// root.userProfile.dragonListController = new DragonListController({
				// 	root: root,
				// 	params: {
				// 		limit: dragonsLimit,
				// 		owner: match?.params.id || undefined,
				// 		search: '',
				// 		typeFilter: [],
				// 		status: [
				// 			EDragonStatus.Selling,
				// 			EDragonStatus.Siring,
				// 			...goalFilterOtherValues,
				// 		],
				// 		page: 1,
				// 	},
				// 	goalFilterOtherValues: goalFilterOtherValues,
				// });

				if (root.userProfile.isProfileWalletEqualCurrentUserWallet) {
					// TODO: Раскомментить когда будут листы драконов
					// root.userProfile.dragonListController.setIsHaveBreedCard(true);
					// Promise.all([root.getCosts(), root.withdrawal.getUserBalance()]);
					await root.home.reserveEggsController.onArrive();
				}

				// TODO: Раскомментить когда будут листы драконов
				// root.userProfile.totalDragons = null;
				// await root.userProfile.dragonListController.load({ isFirstLoad: true });
				// root.userProfile.totalDragons = root.userProfile.dragonListController.total;

				// await root.onboarding.userBalanceOnboarding();
				// await root.onboarding.guidesOnboarding();
			}
		},
		onPageLeave: () => {
			// root.onboarding.endTour();
			root.userProfile.reset();
		},
	},
	/*[ERoute.DragonEgg]: {
		onPageArrive: async (match: IMatchResult) => {
			if (match?.params.id) {
				root.eggPage = new DragonEggPageController(match.params.id);

				await root.eggPage.loadEgg();
			}

			// await root.onboarding.guidesOnboarding();
		},
		onPageLeave: () => {
			root.eggPage = null;
			// root.onboarding.endTour();
		},
	},*/
	[ERoute.Dragon]: {
		onPageArrive: async (match: IMatchResult) => {
			if (match?.params.id) {
				root.dragonPage = new DragonPageController(match.params.id);

				root.dragonPage.childrenListController = new DragonListController({
					root: controller,
					params: {
						limit: 6,
						dragonParentId: match.params.id || undefined,
						search: '',
						page: 1,
					},
				});
				await root.dragonPage.loadDragon();
				await root.dragonPage.childrenListController.reset();
			}

			// await root.onboarding.dragonEarningsOnboarding();
			// await root.onboarding.dragonProfileActionsOnboarding();
			// await root.onboarding.guidesOnboarding();
		},
		onPageLeave: () => {
			root.dragonPage = null;
			// root.onboarding.endTour();
		},
	},
	[ERoute.SellDragon]: {
		onPageArrive: async (match) => {
			if (match?.params.id) {
				await root.getDragon(match.params.id);

				await Promise.all([root.getCosts(), root.withdrawal.getUserBalance()]);

				root.sellDragon.dragonId = match.params.id;

				root.sellDragon.changePageIfNotUsersDragon();
				root.sellDragon.checkDragonStatus();
				root.sellDragon.form.reset();
				root.sellDragon.resetPageState();
			}

			// await root.onboarding.sellDragonAuctionOnboarding();
			// await root.onboarding.guidesOnboarding();
		},
		onPageLeave: () => {
			root.sellDragon.dragonId = undefined;
			// root.onboarding.endTour();
		},
	},
	[ERoute.PutOnSiring]: {
		onPageArrive: async (match) => {
			if (match?.params.id) {
				await root.getDragon(match.params.id);

				await Promise.all([root.getCosts(), root.withdrawal.getUserBalance()]);

				root.putForSiring.dragonId = match.params.id;

				root.putForSiring.changePageIfNotUsersDragon();
				root.putForSiring.checkDragonStatus();
				root.putForSiring.form.reset();
				root.putForSiring.resetPageState();
			}

			// await root.onboarding.putForSiringAuctionOnboarding();
			// await root.onboarding.guidesOnboarding();
		},
		onPageLeave: () => {
			root.putForSiring.dragonId = undefined;
			// root.onboarding.endTour();
		},
	},
	[ERoute.BreedDragon]: {
		onPageArrive: async () => {
			if (!root.currentUser.isRegistered()) {
				root.router.changePage(ERoute.Main);
			}
			await Promise.all([root.getCosts(), root.withdrawal.getUserBalance()]);
			// await root.onboarding.breedDragonsOnboarding();
			// await root.onboarding.guidesOnboarding();
		},
		onPageLeave: () => {
			root.breedDragon.reset();
			// root.onboarding.endTour();
		},
	},
	[ERoute.Marketplace]: {
		onPageArrive: async (_, params) => {
			await root.marketplaceCatalog.init(params);
			// await root.onboarding.marketplaceFiltersOnboarding();
			// await root.onboarding.guidesOnboarding();
		},
		onPageLeave: () => {
			// root.onboarding.endTour();
		},
	},
	[ERoute.Arena]: {
		onPageArrive: async () => {
			// TODO: uncomment when arena is ready
			// root.arena.onArrive();
			/*if (!getAccessToken()) {
				root.chat.initConnectionLikeGuest();
			}*/
			// await root.onboarding.guidesOnboarding();
			// root.onboarding.arenaOnboarding();
		},
		onPageLeave: () => {
			root.arena.onLeave();
			// root.onboarding.endTour();
		},
	},
	[ERoute.ArenaFightPreparing]: {
		onPageArrive: async (match) => {
			/*if (!getAccessToken()) {
				root.chat.initConnectionLikeGuest();
			}*/
			await Promise.all([
				match &&
					match.params.dragonId &&
					(await root.battleRequests.loadDragon(match.params.dragonId)),
			]);

			/*if (!getAccessToken()) {
				root.chat.initConnectionLikeGuest();
			}*/

			// await root.onboarding.guidesOnboarding();
		},
		onPageLeave: () => {
			root.battleRequests.reset(true);
			// root.onboarding.endTour();
		},
	},
	[ERoute.ArenaDragonControl]: {
		onPageArrive: async (match) => {
			if (
				!root.currentUser.isRegistered() ||
				root.currentUser.isBlocked ||
				!root.dragonArena.isUsersDragon()
			) {
				root.router.changePage(ERoute.Main);
			}
			/*if (!getAccessToken()) {
				root.chat.initConnectionLikeGuest();
			}*/
			await Promise.all([
				match && (await root.dragonArena.loadDragon(match.params.id)),
				root.getCosts(),
				root.withdrawal.getUserBalance(),
			]);
			root.dragonArena.checkDragonStatus();
		},
		onPageLeave: () => {
			// root.onboarding.endTour();
		},
	},
	[ERoute.Main]: {
		onPageArrive: async () => {
			// TODO: uncomment when arena is ready
			// if (root.currentUser.isRegistered()) {
			// 	root.arena.onArrive();
			// }
			root.home.onArrive();
			await root.home.reserveEggsController.onArrive();

			setTimeout(() => {
				root.home.openReserveEgg();
			}, 3000);

			root.getCosts();
			// await root.onboarding.startButtonOnboarding();
			// await root.onboarding.guidesOnboarding();
		},
		onPageLeave: () => {
			root.arena.onLeave();
			root.home.reserveEggsController.onLeave();
			// root.onboarding.endTour();
		},
	},
	[ERoute.LatestUpdates]: {
		onPageArrive: async () => {
			await root.latestUpdates.getLatestUpdates();
		},
		onPageLeave: () => {
			// root.onboarding.endTour();
		},
	},
	[ERoute.ArenaWaitingFighters]: {
		onPageArrive: async (_, params) => {
			/*if (!getAccessToken()) {
				root.chat.initConnectionLikeGuest();
			}*/
			await root.arenaCatalog.catalog.setSearchParams(params);
			// await root.onboarding.guidesOnboarding();
		},
		onPageLeave: () => {
			// root.onboarding.endTour();
		},
	},
	[ERoute.ArenaBattle]: {
		onPageArrive: async (_, params) => {
			/*if (!getAccessToken()) {
				root.chat.initConnectionLikeGuest();
			}*/
		},
	},
	[ERoute.PrivacyPolicy]: {
		onPageArrive: async (_, params) => {
			await root.documents.getPrivacyPolicy();
		},
	},
	[ERoute.TermsOfUse]: {
		onPageArrive: async (_, params) => {
			await root.documents.getTermsOfUse();
		},
	},
});

export class RouterController {
	root: RootController;
	pageListeners: IPageListeners | null = null;
	prevPage: Location | null = null;
	currentPage: ERoute = ERoute.Main;
	highlightedPages: ERoute[] = [];

	constructor(root: RootController) {
		this.root = root;
		this.currentPage = window.location.pathname as ERoute;
		makeAutoObservable(this);
	}

	initPageListeners = (): void => {
		this.pageListeners = getPageListeners(this.root);

		customHistory.listen(this.onLocationChange);
		this.onLocationChange(customHistory.location);
	};

	updatePrevPage = (page: Location): void => {
		this.prevPage = page;
	};

	onLocationChange = (location: Location): void => {
		if (this.prevPage) {
			this.callPageListener(this.prevPage)(EPageListenerTypes.OnLeave);
		}
		this.callPageListener(location)(EPageListenerTypes.OnArrive);
		this.currentPage = location.pathname as ERoute;

		this.highlightedPages.includes(this.currentPage) &&
			this.removeHighlightedPage(this.currentPage);

		this.updatePrevPage(location);
	};

	callPageListener =
		(location: Location) =>
		(listenerType: EPageListenerTypes): void => {
			if (this.pageListeners === null) return;

			for (const path of Object.keys(this.pageListeners)) {
				const matchResult: IMatchResult = matchPath(location.pathname, {
					path,
					exact: true,
					strict: true,
				});
				if (matchResult) {
					const urlSearchParams = new URLSearchParams(location.search);
					const params: { [k: string]: string } = {};
					for (const kv of urlSearchParams.entries() as any) {
						params[kv[0]] = kv[1];
					}
					return this.pageListeners[path as ERoute]?.[listenerType]?.(
						matchResult,
						params
					);
				}
			}
		};

	addHighlightedPage = (page: ERoute): void => {
		this.highlightedPages.push(page);
	};

	removeHighlightedPage = (page: ERoute): void => {
		this.highlightedPages = this.highlightedPages.filter((item) => item !== page);
	};

	changePage = (newRoute: ERoute | string): void => {
		customHistory.push(newRoute);
	};
}
