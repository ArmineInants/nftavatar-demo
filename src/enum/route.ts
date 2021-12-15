export enum ERoute {
	Main = '/',

	Cabinet = '/cabinet',
	CabinetSettings = '/cabinet/settings',
	CabinetTransactions = '/cabinet/transactions',

	Marketplace = '/marketplace',

	// DragonEgg = '/egg/:id',

	Dragon = '/dragon/:id',
	SellDragon = '/sell/:id',
	PutOnSiring = '/siring/:id',
	BreedDragon = '/breed',

	User = '/user/:id',
	Arena = '/arena',
	ArenaWaitingFighters = '/arena/waiting-fighters',
	ArenaFightPreparing = '/arena/fight/:id/new',
	ArenaBattle = '/arena/fight',
	ArenaDragonControl = '/arena/dragon/:id',

	Faq = '/faq',
	About = '/about',
	LatestUpdates = '/latest-updates',

	NotFound = '/404',

	PrivacyPolicy = '/privacy-policy',
	TermsOfUse = '/terms-of-use',
}
