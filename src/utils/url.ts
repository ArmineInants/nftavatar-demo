import { etherscanSubdomains } from 'constants/web3';
import { controller } from 'controllers/RootController';
import { EEntityType } from 'enum/entity';
import { ERoute } from 'enum/route';
import { PROD_HOSTNAME, USE_MOCKS } from 'constants/constants';

import { avatarsArray } from 'static/images/Avatars';

export const isLocal = () => {
	return (
		window.location.href.includes('localhost') ||
		window.location.href.includes('192') ||
		window.location.href.includes('ngrok') ||
		window.location.href.includes('127')
	);
};

export const isGoogleTranslate = () => {
	return (
		window.location.href.includes('.translate.goog')
	);
};

export const getApiHost = (protocol: 'wss' | 'https'): string => {
	// When using mocks, send API requests to same origin so MSW can intercept them
	if (typeof window !== 'undefined' && USE_MOCKS) {
		return window.location.origin;
	}
	if (isLocal()) {
		let currentProtocol: string = protocol;
		if (
			process.env.REACT_APP_API_HOSTNAME &&
			!process.env.REACT_APP_API_HOSTNAME.includes('nftbaby')
		) {
			if (protocol === 'wss') currentProtocol = 'ws';
			if (protocol === 'https') currentProtocol = 'http';
		}
		return `${currentProtocol}://${process.env.REACT_APP_API_HOSTNAME}`;
	}

	if (isGoogleTranslate()) {
		return `${protocol}://api.thenovatar.com`;
	}

	const hostname = window.location.hostname;
	return `${protocol}://api.${hostname}`;
};

export const isProd = (): boolean => {
	return window.location.href.includes(PROD_HOSTNAME);
};

export const getEntityUrl = (entityType: EEntityType, id: string): string => {
	switch (entityType) {
		case EEntityType.USER:
			return `/user/${id}`;
		default:
			return '';
	}
};

export const getAvatarIconImageUrl = (avatarId: number | null): string => {
	if (!avatarId) return avatarsArray[0];

	return avatarsArray[avatarId];
};

export const objectToGetParams = (object: {
	[key: string]: string | number | undefined | null;
}): string => {
	const params = Object.entries(object)
		.filter(([, value]) => value !== undefined && value !== null)
		.map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`);

	return params.length > 0 ? `?${params.join('&')}` : '';
};

export const getReplacedUrlById = (route: ERoute, entityId: string): string => {
	return route.replace(':id', entityId);
};

export const getEtherscanUrl = (txHash: string): string => {
	const networkId = controller.appSettings?.network.id;
	return `https://${
		networkId && etherscanSubdomains.get(networkId)
			? etherscanSubdomains.get(networkId) + '.'
			: ''
	}etherscan.io/tx/${txHash}`;
};
