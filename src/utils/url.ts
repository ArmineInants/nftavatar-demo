import { dragonsLimit } from 'constants/layout';
import { etherscanSubdomains } from 'constants/web3';
import { controller } from 'controllers/RootController';
import { EEntityType } from 'enum/entity';
import { ERoute } from 'enum/route';
import { IDragonListParams } from 'interfaces/Dragon';
import { get, isArray } from 'lodash';
import { GITBOOK_URL, PROD_HOSTNAME } from 'constants/constants';

import { eggAvatarsArray } from 'static/images/Avatars';

export const getApiHost = (protocol: 'wss' | 'https'): string => {
	if (window.location.href.includes('localhost') || window.location.href.includes('192')) {
		let currentProtocol: string = protocol;
		if (
			process.env.REACT_APP_API_HOSTNAME &&
			!process.env.REACT_APP_API_HOSTNAME.includes('drago')
		) {
			if (protocol === 'wss') currentProtocol = 'ws';
			if (protocol === 'https') currentProtocol = 'http';
		}
		return `${currentProtocol}://${process.env.REACT_APP_API_HOSTNAME}`;
	}
	const hostname = window.location.hostname;
	return `${protocol}://api.${hostname}`;
};

export const getGitBookUrl = (): string => {
	if (isProd()) {
		return GITBOOK_URL;
	}
	return process.env.REACT_APP_GITBOOK_URL || GITBOOK_URL;
};

export const isProd = (): boolean => {
	return window.location.href.includes(PROD_HOSTNAME);
};

export const getEntityUrl = (entityType: EEntityType, id: string): string => {
	switch (entityType) {
		case EEntityType.DRAGON:
			return `/dragon/${id}`;
		case EEntityType.USER:
			return `/user/${id}`;
		case EEntityType.EGG:
			return `/egg/${id}`;
	}
};

export const getAvatarIconImageUrl = (avatarId: number | null): string => {
	if (!avatarId) return eggAvatarsArray[0];

	return eggAvatarsArray[avatarId];

	// return `https://avatars.dicebear.com/api/female/${avatarId ? avatarId : ''}.svg`;
};

export const objectToGetParams = (object: {
	[key: string]: string | number | undefined | null;
}): string => {
	const params = Object.entries(object)
		.filter(([, value]) => value !== undefined && value !== null)
		.map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`);

	return params.length > 0 ? `?${params.join('&')}` : '';
};

export const dragonListParamsToUrlParams = (listParams: IDragonListParams): URLSearchParams => {
	const searchParams = new window.URLSearchParams();
	for (const [key, value] of Object.entries(listParams)) {
		if ((value || value === 0) && (!isArray(value) || value.length > 0)) {
			searchParams.set(key, value);
		}
	}
	// TODO: сделать универсальнее
	searchParams.set('page', get(listParams, ['page'], '1') + '');
	searchParams.set('from', get(listParams, ['from'], '0') + '');
	searchParams.set('limit', get(listParams, ['limit'], dragonsLimit) + '');
	return searchParams;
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
