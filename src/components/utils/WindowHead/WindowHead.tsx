import React from 'react';
import { matchPath } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { observer } from 'mobx-react-lite';

import { ERoute } from 'enum/route';
import { PROJECT_NAME } from 'constants/constants';
import { controller } from 'controllers/RootController';
import { langService } from 'services/LangService';
import { formatTitle } from 'utils/formatTitle';
import { EPageStatuses } from 'enum/pageStatus';

type TTitles = {
	[k in ERoute]?: () => string;
};

export const WindowHead: React.FC = observer(() => {
	const page = controller.router.currentPage;

	const titles: TTitles = {
		[ERoute.Main]: () => {
			return 'Novatar: 25k NFT avatars ready to become your new Meta Identity';
		},

		[ERoute.User]: () => {
			const isLoaded = controller.userProfile.loadingStatus === EPageStatuses.SUCCESS;

			const userName = controller.userProfile.nickname;

			return isLoaded ? formatTitle(userName || 'Anonymous') : document.title;
		},
		// [ERoute.CabinetTransactions]: () => {
		// 	return formatTitle(langService.getTranslationByPath('pages', 'transactions', 'title'));
		// },
		[ERoute.CabinetSettings]: () => {
			return formatTitle(langService.getTranslationByPath('pages', 'settings', 'title'));
		},

		[ERoute.About]: () => {
			return formatTitle(langService.getTranslationByPath('pages', 'about', 'title'));
		},
		// [ERoute.Faq]: () => {
		// 	return formatTitle(langService.getTranslationByPath('pages', 'faq', 'title'));
		// },
		// [ERoute.LatestUpdates]: () => {
		// 	return formatTitle(langService.getTranslationByPath('pages', 'latestUpdates', 'title'));
		// },
		[ERoute.NotFound]: () => {
			return formatTitle('404');
		},
	};

	const getCurrentTitle = (page: ERoute): string | undefined => {
		for (const path of Object.keys(titles)) {
			const matchResult = matchPath(page, {
				path,
				exact: true,
				strict: true,
			});
			if (matchResult) {
				return titles[path as ERoute]?.();
			}
		}
	};

	return (
		<Helmet>
			{!controller.isGlobalLoading && <title>{getCurrentTitle(page) || PROJECT_NAME}</title>}
		</Helmet>
	);
});
