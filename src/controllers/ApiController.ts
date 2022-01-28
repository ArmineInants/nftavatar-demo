import axios from 'axios';
import {
	applyAuthTokenInterceptor,
	clearAuthTokens,
	IAuthTokens,
	isLoggedIn,
	setAuthTokens,
	TokenRefreshRequest,
} from 'utils/axiosjwt';
// import { IDragonListParams } from 'interfaces/Dragon';
// import { ArenaMessageTypes } from 'enum/arena';
import { getApiHost } from 'utils/url';
import { IAppSettings } from 'interfaces/AppSettings';
import { controller } from 'controllers/RootController';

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
			response = await axios.get(`${apiHostUrl}/settings/get`);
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
		const resp = await axiosUserInstance.get(`/info/user/${walletId}`);
		return !!resp.data.result;
	}

	async getUserSelf() {
		const resp = await axiosUserInstance.get('/account/self');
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

	async changeSettings(
		walletId: string,
		nickname: string,
		//email: string,
		avatarId: number | null
	) {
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

	async removeAccountInformation() {
		return await axiosUserInstance.post('/account/remove');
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
	async clearUnreadTransactions() {
		// return await axiosUserInstance.post('/user/clearUnreadTransactions');
	}
	async withdrawalBalance() {
		// return await axiosUserInstance.post('/user/withdraw');
	}

	async getTransactionsByPaginate(
		from: number,
		limit: number,
		sortBy: string,
		sortDirection: string
	) {
		return await axiosUserInstance.get(
			`/account/transactions?from=${from}&limit=${limit}&sortBy=${sortBy}&sortDirection=${sortDirection}`
		);
	}

	// async getDragonsByPage(params: IDragonListParams) {
	// 	return await axiosUserInstance.get(
	// 		`/dragons?${dragonListParamsToUrlParams(params).toString()}`
	// 	);
	// }

	async getLatestUpdates() {
		return await axios.get(`${process.env.PUBLIC_URL}/latest-updates.json`);
	}

	// Дракон +++

	// async getDragonSelf(id: string) {
	// 	return axiosUserInstance.get(`/dragon/${id}`);
	// }

	// async setDragonName(id: string, name: string) {
	// 	return axiosUserInstance.post(`/dragon/${id}/name`, {
	// 		value: name,
	// 	});
	// }

	// async setDragonBiography(id: string, biography: string) {
	// 	return axiosUserInstance.post(`/dragon/${id}/biography`, {
	// 		value: biography,
	// 	});
	// }

	// async setDragonLikeOrDislike(id: string, userId: string) {
	// 	const resp = await axiosUserInstance.post(`/dragon/${id}/like`);
	// 	return resp.data;
	// }

	// async putDragonOnSale(
	// 	dragonId: string,
	// 	startPrice: number,
	// 	endPrice: number,
	// 	duration: number
	// ) {
	// 	return axiosUserInstance.post(`/dragon/putOnSale/${dragonId}`, {
	// 		startPrice,
	// 		endPrice,
	// 		duration,
	// 	});
	// }

	// async withdrawDragonFromSale(dragonId: string) {
	// 	return axiosUserInstance.post(`/dragon/withdrawFromSale/${dragonId}`);
	// }

	// async putDragonOnSiring(
	// 	dragonId: string,
	// 	startPrice: number,
	// 	endPrice: number,
	// 	duration: number
	// ) {
	// 	return axiosUserInstance.post(`/dragon/putForSiring/${dragonId}`, {
	// 		startPrice,
	// 		endPrice,
	// 		duration,
	// 	});
	// }

	// async withdrawDragonFromSiring(dragonId: string) {
	// 	return axiosUserInstance.post(`/dragon/removeFromSiring/${dragonId}`);
	// }

	// async reportDragon(dragonId: string, text: string) {
	// 	return axiosUserInstance.post(`/dragon/${dragonId}/claim`, {
	// 		description: text,
	// 	});
	// }

	// async getDragonBreedingCost(firstDragonId: string, secondDragonId: string) {
	// 	return axiosUserInstance.post(`/dragon/breed/costs`, {
	// 		sireId: firstDragonId,
	// 		dameId: secondDragonId,
	// 	});
	// }

	// async breedDragons(firstDragonId: string, secondDragonId: string) {
	// 	const response = await axiosUserInstance.post(`/dragon/breed`, {
	// 		firstDragonId,
	// 		secondDragonId,
	// 	});

	// 	if (response.data.success) return true;
	// }

	async buyDragon(dragonId: string, user: string) {
		const response = await axiosUserInstance.post(`/dragon/buy`, {
			dragonId,
			user,
		});

		if (response.data.success) return true;
	}

	// async giftDragon(dragonId: string, walletId: string) {
	// 	return axiosUserInstance.post(`/dragon/gift/${dragonId}`, {
	// 		walletId,
	// 	});
	// }

	// Дракон ---

	async reportUser(walletId: string, text: string) {
		return await axiosUserInstance.post(`/user/${walletId}/claim`, {
			description: text,
		});
	}

	async transactionStarted(hash: string) {
		return await axiosUserInstance.post('/transactionStarted', {
			txHash: hash,
		});
	}

	// яйцо +++

	async getEgg(eggId: string) {
		return await axiosUserInstance.get(`/egg/${eggId}`);
	}

	async setEggBio(eggId: string, value: string) {
		return await axiosUserInstance.post(`/egg/${eggId}/biography`, {
			value,
		});
	}

	// async getEggsByPage(params: IDragonListParams) {
	// 	return await axiosUserInstance.get(`/eggs?${dragonListParamsToUrlParams(params).toString()}`);
	// }

	async getEggsExpDate() {
		return await axiosUserInstance.get('/eggs/exp/date');
	}

	async getEggsSupply() {
		const response = await axiosUserInstance.get('/eggs/supply');

		return response.data;
	}

	async getEggsUserSupply() {
		const response = await axiosUserInstance.get('/eggs/user/supply');

		return response.data;
	}

	// яйцо ---
}

export const apiController = new ApiController();
