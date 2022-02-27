import Web3 from 'web3';
import { currentProviderEvents } from 'web3/CurrentProviderEvents';
import { NETWORK_ID } from 'web3/getWeb3';
import WalletConnectProvider from '@walletconnect/web3-provider';
import { isStrictAndroid } from 'utils/responsive';
import { controller } from '../../controllers/RootController';

export const connectToWalletConnect = (): Promise<Web3> => {
	const infuraId = controller.appSettings?.infura.projectId;

	const displayQrCode = !isStrictAndroid();

	/**
	 * Option @pollingId needs to reduce provider requests to chain.
	 * more details see: gethub issue https://github.com/WalletConnect/walletconnect-monorepo/issues/357
	 */
	const provider = new WalletConnectProvider({
		chainId: NETWORK_ID,
		qrcode: displayQrCode,
		infuraId,
		pollingInterval: 9999999,
		bridge: "https://bridge.walletconnect.org",
		qrcodeModalOptions: {
			mobileLinks: [
				"metamask",
				"ledger",
				"trust",
				"rainbow",
				"argent",
				"imtoken",
				"pillar",
			],
			desktopLinks: []
		}
	});

	const body = document.body;
	let wnd: null | Window = null;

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
		if (!displayQrCode) {
			const uri = payload.params[0];
			wnd = window.open(uri);
		}
	});

	return new Promise(async (resolve, reject) => {
		provider.wc.on('disconnect', () => {
			reject(); // фикс issue walletconnect. нужен чтобы отследить cancel в модалке
		});

		try {
			await provider.enable();
		} catch (e) {
			if (wnd) wnd.close();
			body.classList.remove('modal-open');
			reject();
		}

		body.classList.remove('modal-open');
		if (wnd) wnd.close();
		// @ts-ignore
		resolve(new Web3(provider));
	});
};
