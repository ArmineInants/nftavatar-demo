export enum EWalletStatus {
	NO_WALLET = 'NO_WALLET',
	CONNECTED = 'CONNECTED',
	CONNECTING = 'CONNECTING',
	LOCKED = 'LOCKED',
}

export enum EWalletLockStatus {
	UNOKNOWN = 'UNOKNOWN',
	LOCKED = 'LOCKED',
	UNLOCKED = 'UNLOCKED',
}

export enum EProviders {
	WalletConnect = 'WalletConnect',
	MEWConnect = 'MEWConnect',
	Portis = 'Portis',
	Fortmatic = 'Fortmatic',
	Torus = 'Torus',
	Common = 'Common',
}

export enum EWalletName {
	MEWWallet = 'MEWWallet',
	Portis = 'Portis',
	Fortmatic = 'Fortmatic',
	Torus = 'Torus',
	Metamask = 'Metamask',
	MathWallet = 'MathWallet',
	Coinbase = 'Coinbase',
	WalletConnect = 'WalletConnect',
}
