import { ERoute } from 'enum/route';
import { ReactComponent as TransactionsIcon } from 'static/icons/Header/TransactionsIcon.svg';
import { ReactComponent as ProfileIcon } from 'static/icons/Profile-icon.svg';

import { avatarPaperPath } from 'constants/static';

interface ICommonPath {
	url: ERoute;
	name: string;
	icon?: React.ReactNode;
	isTargetBlank?: boolean;
	isExternalUrl?: boolean;
	isWithMark?: boolean;
	id?: string;
	blockId?: string;
	isNew?: boolean;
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
		blockId: 'novacity-block2-section',
	},
	{
		url: ERoute.Main,
		name: 'Roadmap',
		blockId: 'roadmap-novacity',
	},
	{
		url: ERoute.Comics,
		name: 'Comics',
		isNew: true,
	},
	{
		url: avatarPaperPath as ERoute,
		name: 'Novatar Paper',
		isTargetBlank: true,
		isExternalUrl: true,
	},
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
