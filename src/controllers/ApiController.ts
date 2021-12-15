import axios from 'axios';
import {
	applyAuthTokenInterceptor,
	clearAuthTokens,
	IAuthTokens,
	isLoggedIn,
	setAuthTokens,
	TokenRefreshRequest,
} from 'utils/axiosjwt';
import { IDragonListParams } from 'interfaces/Dragon';
import { ArenaMessageTypes } from 'enum/arena';
import { dragonListParamsToUrlParams, getApiHost } from 'utils/url';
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

	async getUserBalance() {
		return await axiosInstance.get('/user/balance');
	}

	async getCosts() {
		return await axiosInstance.get('/costs');
	}
	async clearUnreadTransactions() {
		return await axiosInstance.post('/user/clearUnreadTransactions');
	}
	async withdrawalBalance() {
		return await axiosInstance.post('/user/withdraw');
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

	async getDragonsByPage(params: IDragonListParams) {
		return await axiosInstance.get(
			`/dragons?${dragonListParamsToUrlParams(params).toString()}`
		);
	}

	async getLatestUpdates() {
		return await axios.get(`${process.env.PUBLIC_URL}/latest-updates.json`);
	}

	// Дракон +++

	async getDragonSelf(id: string) {
		return axiosInstance.get(`/dragon/${id}`);
	}

	async setDragonName(id: string, name: string) {
		return axiosInstance.post(`/dragon/${id}/name`, {
			value: name,
		});
	}

	async setDragonBiography(id: string, biography: string) {
		return axiosInstance.post(`/dragon/${id}/biography`, {
			value: biography,
		});
	}

	async setDragonLikeOrDislike(id: string, userId: string) {
		const resp = await axiosInstance.post(`/dragon/${id}/like`);
		return resp.data;
	}

	async putDragonToArena(dragonId: string) {
		return axiosInstance.post(`/arena/add/${dragonId}`);
	}

	async withdrawDragonFromArena(dragonId: string) {
		return axiosInstance.post(`/arena/remove/${dragonId}`);
	}

	async putDragonOnSale(
		dragonId: string,
		startPrice: number,
		endPrice: number,
		duration: number
	) {
		return axiosInstance.post(`/dragon/putOnSale/${dragonId}`, {
			startPrice,
			endPrice,
			duration,
		});
	}

	async withdrawDragonFromSale(dragonId: string) {
		return axiosInstance.post(`/dragon/withdrawFromSale/${dragonId}`);
	}

	async putDragonOnSiring(
		dragonId: string,
		startPrice: number,
		endPrice: number,
		duration: number
	) {
		return axiosInstance.post(`/dragon/putForSiring/${dragonId}`, {
			startPrice,
			endPrice,
			duration,
		});
	}

	async withdrawDragonFromSiring(dragonId: string) {
		return axiosInstance.post(`/dragon/removeFromSiring/${dragonId}`);
	}

	async reportDragon(dragonId: string, text: string) {
		return axiosInstance.post(`/dragon/${dragonId}/claim`, {
			description: text,
		});
	}

	async getDragonBreedingCost(firstDragonId: string, secondDragonId: string) {
		return axiosInstance.post(`/dragon/breed/costs`, {
			sireId: firstDragonId,
			dameId: secondDragonId,
		});
	}

	async breedDragons(firstDragonId: string, secondDragonId: string) {
		const response = await axiosInstance.post(`/dragon/breed`, {
			firstDragonId,
			secondDragonId,
		});

		if (response.data.success) return true;
	}

	async buyDragon(dragonId: string, user: string) {
		const response = await axiosInstance.post(`/dragon/buy`, {
			dragonId,
			user,
		});

		if (response.data.success) return true;
	}

	async giftDragon(dragonId: string, walletId: string) {
		return axiosInstance.post(`/dragon/gift/${dragonId}`, {
			walletId,
		});
	}

	// Дракон ---

	async removeAccountInformation() {
		return await axiosInstance.post('/user/wallet/remove-account');
	}

	async getUserInfoByWalletId(walletId: string) {
		return await axiosInstance.get(`/user/${walletId}`);
	}

	async reportUser(walletId: string, text: string) {
		return await axiosInstance.post(`/user/${walletId}/claim`, {
			description: text,
		});
	}

	async changeAvatar(file: File) {
		const formData = new FormData();
		formData.set('avatar', file);

		return await axiosInstance.post('/user/upload-avatar', formData);
	}

	// бои ---

	async getFightCost(firstDragonId: string, secondDragonId: string) {
		// return await axiosInstance.post(`/fight/cost`, {
		// 	firstDragonId,
		// 	secondDragonId,
		// });
		return {
			data: {
				fightFee: '0.005',
			},
		};
	}

	async getCurrentBattles(limit = 10) {
		return await axiosInstance.get(`/arena/fights/?limit=${limit}`);
	}

	async initBattleRequest(userDragonId: string, opponentDragonId: string) {
		return await axiosInstance.post('/fight/init', {
			type: 'arena',
			data: {
				messageType: ArenaMessageTypes.BattleInit,
				userDragonId: userDragonId,
				opponentDragonId: opponentDragonId,
			},
		});
	}

	async initTestBattleRequest(userDragonId: string, opponentDragonId: string) {
		return await axiosInstance.post('battle_requests/init_test', {
			userDragonId: userDragonId,
			opponentDragonId: opponentDragonId,
		});
	}

	async transactionStarted(hash: string) {
		return await axiosInstance.post('/transactionStarted', {
			txHash: hash,
		});
	}

	async rejectBattleInvite(fightId: string) {
		return await axiosInstance.post('/fight/reject', {
			fightId,
		});
	}

	async acceptBattleInvite(fightId: string) {
		return await axiosInstance.post('/fight/accept', {
			fightId,
		});
	}

	// яйцо +++

	async getEgg(eggId: string) {
		return await axiosInstance.get(`/egg/${eggId}`);
	}

	async setEggBio(eggId: string, value: string) {
		return await axiosInstance.post(`/egg/${eggId}/biography`, {
			value,
		});
	}

	async getEggsByPage(params: IDragonListParams) {
		return await axiosInstance.get(`/eggs?${dragonListParamsToUrlParams(params).toString()}`);
	}

	async getEggsExpDate() {
		return await axiosInstance.get('/eggs/exp/date');
	}

	async getEggsSupply() {
		const response = await axiosInstance.get('/eggs/supply');

		return response.data;
	}

	async getEggsUserSupply() {
		const response = await axiosInstance.get('/eggs/user/supply');

		return response.data;
	}

	// яйцо ---
}

export const apiController = new ApiController();
