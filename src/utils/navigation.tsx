import { ERoute } from 'enum/route';
import { ReactComponent as TransactionsIcon } from 'static/icons/Header/TransactionsIcon.svg';
// import SettingsIcon from 'static/icons/Header/SettingsIcon.svg';
import { ReactComponent as ProfileIcon } from 'static/icons/Profile-icon.svg';
// import { langService } from 'services/LangService';

import { avatarPaperPath } from 'constants/static';
// import TransactionsIcon from 'static/icons/Header/TransactionsIcon.svg';
// import { getGitBookUrl } from './url';
// import { dragonLanguage } from 'constants/static';
// import { legendPath } from 'constants/static';

interface ICommonPath {
	url: ERoute;
	name: string;
	icon?: React.ReactNode;
	isTargetBlank?: boolean;
	isExternalUrl?: boolean;
	id?: string;
	blockId?: string;
}

interface IOnlyAuthPath {
	url: ERoute;
	name: string;
	icon?: string | React.ReactNode;
}

export const COMMON_PATHS: ICommonPath[] = [
	{
		url: ERoute.Main,
		name: 'About',
		blockId: 'how-it-works',
		// icon: <MarketIcon />,
	},
	// {
	// 	url: ERoute.Arena,
	// 	name: 'How it works',
	// },
	{
		url: ERoute.Main,
		name: 'Roadmap',
		blockId: 'roadmap',
		// isTargetBlank: true,
		// isExternalUrl: true,
	},
	{
		url: ERoute.Main,
		name: 'Wishlist',
		blockId: 'wishlist-block',
		// isTargetBlank: true,
		// isExternalUrl: true,
	},
	// {
	// 	url: ERoute.Arena,
	// 	name: 'FAQ',
	// 	// isTargetBlank: true,
	// 	// isExternalUrl: true,
	// },
	{
		url: avatarPaperPath as ERoute,
		name: 'Novatar Paper',
		isTargetBlank: true,
		isExternalUrl: true,
	},
	/*	{
		url: getGitBookUrl() as ERoute,
		name: langService.getTranslationByPath('pages', 'guides', 'title'),
		icon: <BookIcon />,
		isTargetBlank: true,
		isExternalUrl: true,
		id: 'header-guides-button',
	},*/
];

export const ONLY_AUTH_PATHS: IOnlyAuthPath[] = [
	{
		url: ERoute.User,
		name: 'My profile',
		icon: <ProfileIcon />,
	},
	{
		url: ERoute.CabinetTransactions,
		name: 'Transactions',
		icon: <TransactionsIcon />,
	},
	// {
	// 	url: ERoute.CabinetSettings,
	// 	name: langService.getTranslationByPath('pages', 'settings', 'title'),
	// 	icon: SettingsIcon,
	// },
];
