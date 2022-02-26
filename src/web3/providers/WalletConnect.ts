import Web3 from 'web3';
import { currentProviderEvents } from 'web3/CurrentProviderEvents';
import { NETWORK_ID } from 'web3/getWeb3';
import WalletConnectProvider from '@walletconnect/web3-provider';
import { controller } from 'controllers/RootController';

export const connectToWalletConnect = (): Promise<Web3> => {
	const infuraId = controller.appSettings?.infura.projectId;

	const provider = new WalletConnectProvider({
		chainId: NETWORK_ID,
		infuraId, // TODO заменить на фирменный infura
	});

	const body = document.body;

	currentProviderEvents.setLogoutFromProvider(async () => {
		if (provider) {
			try {
				await provider.close();
			} catch (e) {
				console.error(e);
			}
		}
	});

	provider.connector.on('display_uri', (err, payload) => {
		/*
			Это хак. После второго открытия wallet connect с нашей модалки класс аппендится быстрее, чем закрывается наша модалка,
			из-за этого класс убирается. setTimeout позволяет это 100% обходить
		 */
		setTimeout(() => {
			body.classList.add('modal-open');
		}, 1);
	});

	return new Promise(async (resolve, reject) => {
		provider.wc.on('disconnect', () => {
			reject(); // фикс issue walletconnect. нужен чтобы отследить cancel в модалке
		});

		try {
			await provider.enable();
		} catch (e) {
			body.classList.remove('modal-open');
			reject();
		}

		body.classList.remove('modal-open');
		// @ts-ignore
		resolve(new Web3(provider));
	});
};
