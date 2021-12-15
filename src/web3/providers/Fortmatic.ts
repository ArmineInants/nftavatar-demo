import Fortmatic from 'fortmatic';
import Web3 from 'web3';
import { currentProviderEvents } from 'web3/CurrentProviderEvents';
import { NETWORK_NAME } from 'web3/getWeb3';
import { isProd } from 'utils/url';

export const connectToFortmatic = (): Web3 => {
	const key = isProd() ? 'pk_live_D0AD40486DA55D57' : 'pk_test_C0B4D7BE8B113A00';
	const fm = new Fortmatic(key, NETWORK_NAME);
	const provider = fm.getProvider();
	const web3 = new Web3(provider as any);
	currentProviderEvents.setLogoutFromProvider(async () => {
		// await fm.user.logout();
	});

	return web3;
};
