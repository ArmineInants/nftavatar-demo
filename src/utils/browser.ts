import { EBrowser } from 'enum/browser';

import { isMobileOrTablet } from 'utils/responsive';

export const browserType = (): EBrowser => {
	if (/(OPR)/i.test(navigator.userAgent)) return EBrowser.Opera;
	if (/(Edg)/i.test(navigator.userAgent)) return EBrowser.Edge;
	if (/(Firefox)/i.test(navigator.userAgent)) return EBrowser.Firefox;
	if (/(Chrome)/i.test(navigator.userAgent)) return EBrowser.Chrome;
	if (/(CriOS)/i.test(navigator.userAgent)) return EBrowser.Chrome;
	if (/(Safari)/i.test(navigator.userAgent)) return EBrowser.Safari;
	return EBrowser.Unknown;
};

const chromeMetaMaskStoreLink =
	'https://chrome.google.com/webstore/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en';
const firefoxMetaMaskStoreLink =
	'https://addons.mozilla.org/en-US/firefox/addon/ether-metamask/?utm_source=addons.mozilla.org&utm_medium=referral&utm_content=search';
const chromeMathWalletStoreLink =
	'https://chrome.google.com/webstore/detail/math-wallet/afbcbjpbpfadlkmhmclhkeeodmamcflc?hl=en';

export const getLinkForMetaMaskInstall = (): string => {
	const browser = browserType();
	if (browser === EBrowser.Firefox) return firefoxMetaMaskStoreLink;
	return chromeMetaMaskStoreLink;
};

export const getLinkForMathWalletInstall = (): string => {
	return chromeMathWalletStoreLink;
};

export const isCoinbaseBrowser = (): boolean => {
	return window['ethereum'] && window['ethereum']['isCoinbaseWallet'];
};

export const isMetamaskMobileBrowser = (): boolean => {
	return window['ethereum'] && window['ethereum']['isMetaMask'] && isMobileOrTablet();
};
