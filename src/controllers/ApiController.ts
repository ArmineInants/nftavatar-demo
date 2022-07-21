import axios from 'axios';
import {
	applyAuthTokenInterceptor,
	clearAuthTokens,
	IAuthTokens,
	isLoggedIn,
	setAuthTokens,
	TokenRefreshRequest,
} from 'utils/axiosjwt';
import { getApiHost } from 'utils/url';
import { IAppSettings } from 'interfaces/AppSettings';
import { controller } from 'controllers/RootController';
import { isProd } from 'utils/url';
import { API } from 'interfaces/api.interfaces';

const apiHostUrl = getApiHost('https');
const apiUserUrl = apiHostUrl + '/user/v1';
const apiAvatarUrl = apiHostUrl + '/avatar/v1';
const apiUrl = apiHostUrl + '/api/v1';

const axiosUserInstance = axios.create({
	baseURL: apiUserUrl,
});

const axiosAvatarInstance = axios.create({
	baseURL: apiAvatarUrl,
});

const axiosInstance = axios.create({
	baseURL: apiUrl,
});

export const requestRefresh: TokenRefreshRequest = async (
	refreshToken: string
): Promise<IAuthTokens | string> => {
	let response;
	try {
		response = await axios.post(`${apiUserUrl}/auth/exchange`, {
			token: refreshToken,
		});
	} catch (error) {
		controller.currentUser.logout().then();
		clearAuthTokens();
		return '';
	}

	return {
		accessToken: response.data.result.access,
		refreshToken: response.data.result.refresh,
	};
};
applyAuthTokenInterceptor(axiosUserInstance, { requestRefresh });

class ApiController {
	async getAppSettings(): Promise<IAppSettings> {
		let response;
		try {
			response = await axios.get(
				`${apiHostUrl}/settings-service/settings&cache_bust=${new Date().getTime()}`
			);
		} catch (error) {
			return {
				infura: {
					projectId: '',
				},
				coinbase: {
					link: '',
				},
				metamask: {
					link: '',
				},
				network: {
					id: '1',
				},
				maintenance: {
					enabled: isProd(),
				},
				imageCdnUrl: '',
			};
		}
		return response.data;
	}

	async getContractInfo() {
		const resp = await axiosInstance.get(`/contract_info`);
		return resp.data.result.info;
	}

	async isUserRegistered(walletId: string) {
		const resp = await axiosUserInstance.get(`/info/user/${walletId}`);
		return !!resp.data.result;
	}

	async getUserSelf() {
		const resp = await axiosUserInstance.get('/account/self');
		return resp.data.result;
	}

	async getUserWishlistEmail() {
		const resp = await axiosUserInstance.get('/wishlist');
		return resp.data.result;
	}

	async getUserNewsletterEmail() {
		const resp = await axiosUserInstance.get('/newsletter')
		return resp.data.result;
	}

	async subscribeUserToNewsletter(email: string) {
		const resp = await axiosUserInstance.post('/newsletter', { email });
		return resp.data.result;
	}

	async getNonce(walletId: string) {
		const resp = await axiosUserInstance.post(`/auth/signin`, { walletAddress: walletId });
		return resp.data.result.nonce;
	}

	async signUser(walletId: string, sign: string) {
		if (this.isUserLogged()) {
			return true;
		}

		const resp = await axiosUserInstance.post(`/auth/verify`, {
			walletAddress: walletId,
			sign,
		});
		if (
			!resp.data ||
			!resp.data.result ||
			!resp.data.result.access ||
			!resp.data.result.refresh
		) {
			throw new Error('Incorrect response payload');
		}
		setAuthTokens({
			accessToken: resp.data.result.access,
			refreshToken: resp.data.result.refresh,
		});
		return true;
	}

	isUserLogged() {
		return isLoggedIn();
	}

	async logoutUser() {
		clearAuthTokens();
	}

	async changeSettings(walletId: string, nickname: string, avatarId: number | null) {
		// TODO: типизировать реквесты и респонсы
		const requestData: any = {
			walletAddress: walletId,
			nickname,
			//email,
		};
		if (avatarId) {
			requestData['avatarId'] = avatarId;
		}
		const resp = await axiosUserInstance.post(`/account/update`, requestData);
		return resp.data.result;
	}

	async removeAccountInformation(walletAddress: string) {
		return await axiosUserInstance.post('/account/remove', { walletAddress });
	}

	async addToWishlist(email: string) {
		return await axiosUserInstance.post('/wishlist', { email });
	}

	async removeFromWishlist() {
		return await axiosUserInstance.post('/wishlist', { email: '' });
	}

	async getUserInfoByWalletId(walletId: string) {
		return await axiosUserInstance.get(`/info/user/${walletId}`);
	}

	async changeAvatar(file: File) {
		const formData = new FormData();
		formData.set('avatar', file);

		return await axiosUserInstance.post('/user/upload-avatar', formData);
	}

	async getUserBalance() {
		return await axiosUserInstance.get('/account/balance');
	}

	async getCosts() {
		return await axiosInstance.get('/costs');
	}

	async getSupply() {
		const response = await axiosInstance.get('/market');
		return response.data.result;
	}

	async clearUnreadTransactions() {
		// return await axiosUserInstance.post('/user/clearUnreadTransactions');
	}

	async withdrawalBalance() {
		// return await axiosUserInstance.post('/user/withdraw');
	}

	async getTransactionsByPaginate(from: number, limit: number, sortBy: string, sortDirection: string) {
		return await axiosUserInstance.get(
			`/account/transactions?from=${from}&limit=${limit}&sortBy=${sortBy}&sortDirection=${sortDirection}`
		);
	}

	async getLatestUpdates() {
		return await axios.get(`${process.env.PUBLIC_URL}/latest-updates.json`);
	}

	// Adult +++

	async reportUser(walletId: string, text: string) {
		return await axiosUserInstance.post(`/user/${walletId}/claim`, {
			description: text,
		});
	}

	async transactionStarted(hash: string, data: string) {
		return await axiosUserInstance.post('/account/transactions', {
			tnxHash: hash,
			objectName: 'AvatarMarket.AvatarPresold',
			data,
		});
	}

	async getAvatarsInfo(ids: number[]): Promise<API.AvatarInfo.Result[]> {
		const res = (await axiosAvatarInstance.post<any, API.AvatarInfo.Response>('/info', { ids }))

		// return Promise.resolve([
		// 	{
		// 		id: 1,
		// 		mintedAt: 1658595600000, // timestamp the Ava was minted
		// 		grownAt: 0, // timestamp the Ava was Grow Up
		// 		json: '', // something not discovered
		// 		ipfsJsonUrl: '', // url to IPFS ava image
		// 		fileName: '/img' // url to S3 ava image
		// 	},
		// 	{
		// 		id: 2,
		// 		mintedAt: 0, // timestamp the Ava was minted
		// 		grownAt: 0, // timestamp the Ava was Grow Up
		// 		json: '', // something not discovered
		// 		ipfsJsonUrl: '', // url to IPFS ava image
		// 		fileName: '/img' // url to S3 ava image
		// 	},
		// ])
		return res.data.result
	}
}

export const apiController = new ApiController();

(window as any).api = apiController