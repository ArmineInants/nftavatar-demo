export enum ERoute {
	Main = '/',
	DebugInfo = '/debug-info',

	Cabinet = '/cabinet',
	CabinetSettings = '/cabinet/settings',
	CabinetTransactions = '/cabinet/transactions',

	User = '/user/:id',

	Graffiti = '/graffiti',
	Comics = '/comics',

	Faq = '/faq',
	About = '/about',
	LatestUpdates = '/latest-updates',

	NotFound = '/404',

	PrivacyPolicy = '/privacy-policy',
	TermsOfUse = '/terms-of-use',
}
