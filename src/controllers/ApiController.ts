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

const apiHostUrl = getApiHost('https');
const apiUrl = apiHostUrl + '/api-service/v1';

const axiosInstance = axios.create({
	baseURL: apiUrl,
});

export const requestRefresh: TokenRefreshRequest = async (
	refreshToken: string
): Promise<IAuthTokens | string> => {
	let response;
	try {
		response = await axios.post(`${apiUrl}/auth/refresh_token`, {
			refresh_token: refreshToken,
		});
	} catch (error) {
		controller.currentUser.logout().then();
		clearAuthTokens();
		return '';
	}

	return {
		accessToken: response.data.access_token,
		refreshToken: response.data.refresh_token,
	};
};
applyAuthTokenInterceptor(axiosInstance, { requestRefresh });

class ApiController {
	async getAppSettings(): Promise<IAppSettings> {
		let response;
		try {
			response = await axios.get(`${apiHostUrl}/settings-service/settings`);
		} catch (error) {
			return {
				chat: {
					appId: '',
					authKey: '',
					authSecret: '',
					accountKey: '',
					config: {},
					guest: {
						login: '',
						password: '',
					},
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
			};
		}
		return response.data;
	}

	async getContractInfo() {
		const resp = await axiosInstance.get(`/contract_info`);
		return resp.data.result;
	}

	async isUserRegistered(walletId: string) {
		const resp = await axiosInstance.get(`/user/is_registered/${walletId}`);
		return resp.data.result;
	}

	async getUserSelf() {
		const resp = await axiosInstance.get('/user/self');
		return resp.data.result;
	}

	async getUserWishlistEmail() {
		const resp = await axiosInstance.get('/user/wishlist/email');
		return resp.data.result;
	}

	async getNonce(walletId: string) {
		const resp = await axiosInstance.post(`/auth/${walletId}/nonce`);
		return resp.data.nonce;
	}

	async signUser(walletId: string, sign: string) {
		if (this.isUserLogged()) {
			return true;
		}

		const resp = await axiosInstance.post(`/auth/sign`, { address: walletId, sign });
		if (!resp.data || !resp.data.access_token || !resp.data.refresh_token) {
			throw new Error('Incorrect response payload');
		}
		setAuthTokens({
			accessToken: resp.data.access_token,
			refreshToken: resp.data.refresh_token,
		});
		return true;
	}

	isUserLogged() {
		return isLoggedIn();
	}

	async logoutUser() {
		clearAuthTokens();
	}

	async changeSettings(
		walletId: string,
		nickname: string,
		//email: string,
		avatarId: number | null
	) {
		// TODO: типизировать реквесты и респонсы
		const requestData: any = {
			walletId,
			nickname,
			//email,
		};
		if (avatarId) {
			requestData['avatarId'] = avatarId;
		}
		const resp = await axiosInstance.patch(`/user/settings`, requestData);
		return resp.data;
	}

	async removeAccountInformation() {
		return await axiosInstance.post('/user/wallet/remove-account');
	}

	async addToWishlist(email: string) {
		return await axiosInstance.patch('/user/wishlist', { email });
	}

	async removeFromWishlist() {
		return await axiosInstance.patch('/user/wishlist', { email: '' });
	}

	async getUserInfoByWalletId(walletId: string) {
		return await axiosInstance.get(`/user/${walletId}`);
	}

	async changeAvatar(file: File) {
		const formData = new FormData();
		formData.set('avatar', file);

		return await axiosInstance.post('/user/upload-avatar', formData);
	}

	async getUserBalance() {
		// return await axiosInstance.get('/user/balance');
	}

	async getCosts() {
		return await axiosInstance.get('/costs');
	}
	async clearUnreadTransactions() {
		// return await axiosInstance.post('/user/clearUnreadTransactions');
	}
	async withdrawalBalance() {
		// return await axiosInstance.post('/user/withdraw');
	}

	async getTransactionsByPaginate(
		from: number,
		limit: number,
		sortBy: string,
		sortDirection: string
	) {
		return await axiosInstance.get(
			`/user/transactions?from=${from}&limit=${limit}&sortBy=${sortBy}&sortDirection=${sortDirection}`
		);
	}

	// async getNovatarsByPage(params: INovatarListParams) {
	// 	return await axiosInstance.get(
	// 		`/Novatars?${NovatarListParamsToUrlParams(params).toString()}`
	// 	);
	// }

	async getLatestUpdates() {
		return await axios.get(`${process.env.PUBLIC_URL}/latest-updates.json`);
	}

	// Дракон +++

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

	async setNovatarLikeOrDislike(id: string, userId: string) {
		const resp = await axiosInstance.post(`/Novatar/${id}/like`);
		return resp.data;
	}

	async putNovatarToArena(NovatarId: string) {
		return axiosInstance.post(`/arena/add/${NovatarId}`);
	}

	async withdrawNovatarFromArena(NovatarId: string) {
		return axiosInstance.post(`/arena/remove/${NovatarId}`);
	}

	async putNovatarOnSale(
		NovatarId: string,
		startPrice: number,
		endPrice: number,
		duration: number
	) {
		return axiosInstance.post(`/Novatar/putOnSale/${NovatarId}`, {
			startPrice,
			endPrice,
			duration,
		});
	}

	async withdrawNovatarFromSale(NovatarId: string) {
		return axiosInstance.post(`/Novatar/withdrawFromSale/${NovatarId}`);
	}

	async putNovatarOnSiring(
		NovatarId: string,
		startPrice: number,
		endPrice: number,
		duration: number
	) {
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

	async breedNovatars(firstNovatarId: string, secondNovatarId: string) {
		const response = await axiosInstance.post(`/Novatar/breed`, {
			firstNovatarId,
			secondNovatarId,
		});

		if (response.data.success) return true;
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

	// Дракон ---

	async reportUser(walletId: string, text: string) {
		return await axiosInstance.post(`/user/${walletId}/claim`, {
			description: text,
		});
	}

	async transactionStarted(hash: string) {
		return await axiosInstance.post('/transactionStarted', {
			txHash: hash,
		});
	}

	// яйцо +++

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

	// яйцо ---
}

export const apiController = new ApiController();
