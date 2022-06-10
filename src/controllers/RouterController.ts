import { customHistory } from 'utils/history';
import { Location } from 'history';
import { controller, RootController } from 'controllers/RootController';
import { ERoute } from 'enum/route';
import { match, matchPath } from 'react-router-dom';
import { makeAutoObservable } from 'mobx';
import { IParamsResult } from 'interfaces/Navigation';

import { isMobileOrTablet } from 'utils/responsive';
import { web3Controller } from 'controllers/Web3Controller';

enum EPageListenerTypes {
	OnArrive = 'onPageArrive',
	OnLeave = 'onPageLeave',
}

type IMatchResult = match<{ id: string; NovatarId?: string }> | null;

type IPageListener = (match: IMatchResult, params: IParamsResult) => void;

type IPageListeners = {
	[k in ERoute]?: {
		[key in EPageListenerTypes]?: IPageListener;
	};
};

const triggerGameStartIfMetamaskMobile = async (root: RootController): Promise<void> => {
	if (window.ethereum && isMobileOrTablet()) {
		//Чтобы подписка метамаска в приложении не открывалась после логаута
		const isUserLogout = controller.storage.getItem('userLogout');

		const accounts = await web3Controller.getAccounts();

		!accounts.length && !isUserLogout && (await root.gameStartHandler());
	}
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
			// root.router.changePage(ERoute.Main);

			// тригерим авторизацию если юзер зашел с метамаска мобильного
			await triggerGameStartIfMetamaskMobile(root);
			if (match?.params.id && match?.params.id !== 'null') {
				await root.userProfile.getUserInfoByWalletId(match.params.id);
			}
		},
		onPageLeave: () => {
			// root.onboarding.endTour();
			root.userProfile.reset();
		},
	},
	[ERoute.Graffiti]: {
		onPageArrive: () => {
			document.body.classList.add('modal-open');
		},
		onPageLeave: () => {
			document.body.classList.remove('modal-open');
		},
	},
	[ERoute.Comics]: {
		onPageArrive: () => {
			document.body.classList.add('modal-open');
		},
		onPageLeave: () => {
			document.body.classList.remove('modal-open');
		},
	},
	[ERoute.Main]: {
		onPageArrive: async () => {
			root.home.onArrive();

			// тригерим авторизацию если юзер зашел с метамаска мобильного
			await triggerGameStartIfMetamaskMobile(root);

			root.getCosts();
		},
		onPageLeave: () => {
			root.home.appearingNovacity.leave();
			// root.onboarding.endTour();
		},
	},
	[ERoute.LatestUpdates]: {
		onPageArrive: async () => {
			// тригерим авторизацию если юзер зашел с метамаска мобильного
			await triggerGameStartIfMetamaskMobile(root);

			await root.latestUpdates.getLatestUpdates();
		},
		onPageLeave: () => {
			// root.onboarding.endTour();
		},
	},

	[ERoute.PrivacyPolicy]: {
		onPageArrive: async (_, params) => {
			// тригерим авторизацию если юзер зашел с метамаска мобильного
			await triggerGameStartIfMetamaskMobile(root);

			await root.documents.getPrivacyPolicy();
		},
	},
	[ERoute.TermsOfUse]: {
		onPageArrive: async (_, params) => {
			// тригерим авторизацию если юзер зашел с метамаска мобильного
			await triggerGameStartIfMetamaskMobile(root);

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
