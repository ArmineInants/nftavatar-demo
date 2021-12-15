import Web3 from 'web3';
import Portis from '@portis/web3';
import { NETWORK_NAME } from 'web3/getWeb3';
import { currentProviderEvents } from 'web3/CurrentProviderEvents';
import { providerInstances } from 'web3/ProviderInstances';

export const connectToPortis = (): Web3 => {
	if (providerInstances.portis === null) {
		providerInstances.portis = new Portis('92412b64-d764-43ac-9f00-18c868a44687', NETWORK_NAME);
	}
	const web3 = new Web3(providerInstances.portis.provider);
	currentProviderEvents.setLogoutFromProvider(async () => {
		if (providerInstances.portis !== null) {
			// await providerInstances.portis.logout();
		}
	});

	return web3;
};
