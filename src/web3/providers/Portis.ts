import Web3 from 'web3';
import Portis from '@portis/web3';
import { NETWORK_NAME } from 'web3/getWeb3';
import { currentProviderEvents } from 'web3/CurrentProviderEvents';
import { providerInstances } from 'web3/ProviderInstances';

export const connectToPortis = (): Web3 => {
	if (providerInstances.portis === null) {
		console.log(NETWORK_NAME);
		providerInstances.portis = new Portis('7a393d63-70b4-49f4-9c21-187282e34213', 'rinkeby');
	}
	const web3 = new Web3(providerInstances.portis.provider);
	currentProviderEvents.setLogoutFromProvider(async () => {
		if (providerInstances.portis !== null) {
			// await providerInstances.portis.logout();
		}
	});

	return web3;
};
