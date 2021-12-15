import Torus from '@toruslabs/torus-embed';
import Web3 from 'web3';
import { currentProviderEvents } from 'web3/CurrentProviderEvents';
import { NETWORK_NAME } from 'web3/getWeb3';

export const connectToTorus = async (): Promise<Web3> => {
	const torus = new Torus({
		buttonPosition: 'bottom-left',
	});
	await torus.init({
		buildEnv: 'production', // production, testing, ...
		network: {
			host: NETWORK_NAME,
		},
		enableLogging: false,
		useLocalStorage: false,
	});

	const web3 = new Web3(torus.provider as any);

	currentProviderEvents.setLogoutFromProvider(async () => {
		await torus.cleanUp();
	});

	return web3;
};
