import Web3 from 'web3';
import { currentProviderEvents } from 'web3/CurrentProviderEvents';
import { NETWORK_ID } from 'web3/getWeb3';
import WalletConnectProvider from '@walletconnect/web3-provider';

export const connectToWalletConnect = (): Promise<Web3> => {
	const provider = new WalletConnectProvider({
		chainId: NETWORK_ID,
		infuraId: '2fa1992d3b204dd0bda52106c0b73d58', // TODO заменить на фирменный infura
	});

	currentProviderEvents.setLogoutFromProvider(async () => {
		if (provider) {
			try {
				await provider.close();
			} catch (e) {
				console.error(e);
			}
		}
	});

	return new Promise(async (resolve, reject) => {
		provider.wc.on('disconnect', () => {
			reject(); // фикс issue walletconnect. нужен чтобы отследить cancel в модалке
		});

		try {
			await provider.enable();
		} catch (e) {
			reject();
		}

		// @ts-ignore
		resolve(new Web3(provider));
	});
};
