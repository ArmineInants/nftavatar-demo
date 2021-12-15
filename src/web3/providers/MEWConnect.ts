// @ts-ignore
import MEWconnect from '@myetherwallet/mewconnect-web-client';
import { controller } from 'controllers/RootController';
import { web3Controller } from 'controllers/Web3Controller';
import Web3 from 'web3';
import { currentProviderEvents } from 'web3/CurrentProviderEvents';
import { NETWORK_ID, NETWORK_NAME } from 'web3/getWeb3';

export const connectToMewConnect = (): Promise<Web3> => {
	return new Promise(async (resolve) => {
		if (!MEWconnect.Provider.isConnected) {
			const mewConnect = new MEWconnect.Provider({
				chainId: NETWORK_ID,
				noUrlCheck: true,
				rpcUrl: `https://${NETWORK_NAME}.infura.io/v3/61546fcfaaa748d69939f457e2e572a8`,
			});
			const provider = mewConnect.makeWeb3Provider();

			mewConnect.on('disconnected', async () => {
				controller.currentUser.logout();
			});

			mewConnect.on('popupWindowClosed', async () => {
				web3Controller.reset();
				controller.isGlobalLoading = false;
			});

			currentProviderEvents.setLogoutFromProvider(async () => {
				if (mewConnect) {
					await mewConnect.disconnect();
				}
			});

			resolve(new Web3(provider));
		}
	});
};
