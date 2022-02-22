import { getWeb3Type } from 'interfaces/web3';
import { EProviders } from 'enum/web3';
import { isProd } from 'utils/url';
import Web3 from 'web3';

export const NETWORK_NAME = isProd() ? 'mainnet' : 'rinkeby';
export const NETWORK_ID = isProd() ? 1 : 4;

const providers = {
	// Для Coinbase, Metamask, MathWallet
	[EProviders.Common]: async () => {
		return new Web3(window.ethereum);
	},
	[EProviders.WalletConnect]: async () =>
		import(
			/* webpackChunkName: "[WalletConnect]" */
			'web3/providers/WalletConnect'
			).then(async ({ connectToWalletConnect }) => {
			return connectToWalletConnect();
		}),
	[EProviders.Fortmatic]: async () =>
		import(
			/* webpackChunkName: "[Fortmatic]" */
			'web3/providers/Fortmatic'
		).then(({ connectToFortmatic }) => {
			return connectToFortmatic();
		}),
	[EProviders.MEWConnect]: async () =>
		import(
			/* webpackChunkName: "[MEWConnect]" */
			'web3/providers/MEWConnect'
		).then(({ connectToMewConnect }) => {
			return connectToMewConnect();
		}),
	[EProviders.Portis]: async () =>
		import(
			/* webpackChunkName: "[Portis]" */
			'web3/providers/Portis'
		).then(({ connectToPortis }) => {
			return connectToPortis();
		}),
	[EProviders.Torus]: async () =>
		import(
			/* webpackChunkName: "[Torus]" */
			'web3/providers/Torus'
		).then(({ connectToTorus }) => {
			return connectToTorus();
		}),
};

const getWeb3Instance = async (provider: EProviders): Promise<Web3> => {
	try {
		alert(`getWeb3Instance ${provider}`)
		const web3 = await providers[provider]();
		return web3;
	} catch (error) {
		console.error('getWeb3 error', error);
		alert(`getWeb3 error ${error}`)
		return import('web3').then((Web3) => {
			return new Web3.default(null);
		});
	}
};

const getWeb3 = async (type: getWeb3Type, provider: EProviders): Promise<Web3> => {
	return new Promise(async (resolve) => {
		// Wait for loading completion to avoid race conditions with web3 injection timing.
		if (type === 'addListener') {
			window.addEventListener('load', async () => {
				alert('addListener')
				resolve(await getWeb3Instance(provider));
			});
		} else if (type === 'execute') {
			alert('execute')
			resolve(await getWeb3Instance(provider));
		}
	});
};

export default getWeb3;
