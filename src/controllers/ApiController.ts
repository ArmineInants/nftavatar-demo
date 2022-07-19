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
import qs from 'query-string'


const apiHostUrl = getApiHost('https');
const apiUserUrl = apiHostUrl + '/user/v1';
const apiUrl = apiHostUrl + '/api/v1';

const axiosUserInstance = axios.create({
	baseURL: apiUserUrl,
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
				}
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

	async getNovatarSelf(id: string) {
		return axiosInstance.get(`/Novatar/${id}`);
	}

	async setNovatarName(id: string, name: string) {
		return axiosInstance.post(`/Novatar/${id}/name`, {
			value: name,
		});
	}

	async setNovatarBiography(id: string, biography: string) {
		return axiosInstance.post(`/Novatar/${id}/biography`, {
			value: biography,
		});
	}

	// todo userId is unused variable here
	async setNovatarLikeOrDislike(id: string, userId: string) {
		const resp = await axiosInstance.post(`/Novatar/${id}/like`);
		return resp.data;
	}

	async putNovatarToArena(NovatarId: string) {
		return axiosInstance.post(`/arena/add/${NovatarId}`);
	}

	async putNovatarOnSale(NovatarId: string, startPrice: number, endPrice: number, duration: number) {
		return axiosInstance.post(`/Novatar/putOnSale/${NovatarId}`, {
			startPrice,
			endPrice,
			duration,
		});
	}

	async withdrawNovatarFromSale(NovatarId: string) {
		return axiosInstance.post(`/Novatar/withdrawFromSale/${NovatarId}`);
	}

	async putNovatarOnSiring(NovatarId: string, startPrice: number, endPrice: number, duration: number) {
		return axiosInstance.post(`/Novatar/putForSiring/${NovatarId}`, {
			startPrice,
			endPrice,
			duration,
		});
	}

	async withdrawNovatarFromSiring(NovatarId: string) {
		return axiosInstance.post(`/Novatar/removeFromSiring/${NovatarId}`);
	}

	async reportNovatar(NovatarId: string, text: string) {
		return axiosInstance.post(`/Novatar/${NovatarId}/claim`, {
			description: text,
		});
	}

	async getNovatarBreedingCost(firstNovatarId: string, secondNovatarId: string) {
		return axiosInstance.post(`/Novatar/breed/costs`, {
			sireId: firstNovatarId,
			dameId: secondNovatarId,
		});
	}

	async buyNovatar(NovatarId: string, user: string) {
		const response = await axiosInstance.post(`/Novatar/buy`, {
			NovatarId,
			user,
		});

		if (response.data.success) return true;
	}

	async giftNovatar(NovatarId: string, walletId: string) {
		return axiosInstance.post(`/Novatar/gift/${NovatarId}`, {
			walletId,
		});
	}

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

	async getNovatar(novatarId: string) {
		return await axiosInstance.get(`/novatar/${novatarId}`);
	}

	async setNovatarBio(novatarId: string, value: string) {
		return await axiosInstance.post(`/novatar/${novatarId}/biography`, {
			value,
		});
	}

	// async getNovatarsByPage(params: INovatarListParams) {
	// 	return await axiosInstance.get(`/novatars?${NovatarListParamsToUrlParams(params).toString()}`);
	// }

	async getNovatarsExpDate() {
		return await axiosInstance.get('/novatars/exp/date');
	}

	async getNovatarsSupply() {
		const response = await axiosInstance.get('/novatars/supply');

		return response.data;
	}

	async getNovatarsUserSupply() {
		const response = await axiosInstance.get('/novatars/user/supply');
		return response.data;
	}

	async getAvatarsInfo(ids: number[]):Promise<API.AvatarInfo.Result[]> {
		// const res = (await axiosInstance.get<any, API.AvatarInfo.Response>(
		// 	`/novatars/v1/info?${qs.stringify({ ids })})}`))

		return Promise.resolve([
			{
				id: 1,
				mintedAt: 0, // timestamp the Ava was minted
				grownAt: 0, // timestamp the Ava was Grow Up
				json: '', // something not discovered
				ipfsJsonUrl: '', // url to IPFS ava image
				fileName: '/img' // url to S3 ava image
			},
			{
				id: 2,
				mintedAt: 1242134124124, // timestamp the Ava was minted
				grownAt: 0, // timestamp the Ava was Grow Up
				json: '', // something not discovered
				ipfsJsonUrl: '', // url to IPFS ava image
				fileName: '/img' // url to S3 ava image
			},
		])
		// return res.data.result
	}
}

export const apiController = new ApiController();

(window as any).api = apiController