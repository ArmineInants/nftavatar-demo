import { laptop, mobile, tablet, watch } from 'constants/CSS';
import { isCoinbaseBrowser } from 'utils/browser';

export const isWindowsOS = (): boolean => {
	return /Win/i.test(navigator.appVersion);
};

export const isChrome = (): boolean => {
	return /Chrome/i.test(navigator.userAgent);
};

export const isMobileOrTablet = (): boolean => {
	return (
		/(android|iphone|ipad|mobile)/i.test(navigator.userAgent) ||
		(/Macintosh/.test(navigator.userAgent) && 'ontouchend' in document)
	);
};

export const isAndroid = (): boolean => {
	return /(android|mobile)/i.test(navigator.userAgent);
};

export const isIos = (): boolean => {
	return /(iphone|ipad)/i.test(navigator.userAgent);
};

export const isSafari = (): boolean => {
	return /Safari/i.test(navigator.userAgent) && !/Chrome/i.test(navigator.userAgent);
};

export const isStrictAndroid = (): boolean => {
	return /android/i.test(navigator.userAgent);
};

export const isWatchWidth = (): boolean => {
	return window.innerWidth <= watch;
};

export const isMobileWidth = (): boolean => {
	return window.innerWidth <= mobile;
};

export const isMobileOrTabletWidth = (): boolean => {
	return window.innerWidth <= tablet;
};

export const isLaptopWidth = (): boolean => {
	return window.innerWidth <= laptop && window.innerWidth > tablet;
};

export const isMoreThanLaptopWidth = (): boolean => {
	return window.innerWidth > laptop;
};

export const isMoreThenMobileWidth = (): boolean => {
	return window.innerWidth > mobile;
};

export const addPaddingForKeyboard = (
	node: HTMLDivElement | null,
	config = {
		isSet100Height: false,
		isMinKeyboard: false,
	}
): void => {
	if (node === null || !isAndroid() || !isCoinbaseBrowser()) return;
	if (config.isMinKeyboard) node.classList.add('min-keyboard');
	else node.classList.add('keyboard');
	if (config.isSet100Height) node.classList.add('height100-for-keyboard');
};

export const removePaddingForKeyboard = (node: HTMLDivElement | null): void => {
	if (node === null) return;
	node.classList.remove('keyboard');
	node.classList.remove('min-keyboard');
	node.classList.remove('height100-for-keyboard');
};
