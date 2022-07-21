import { makeObservable, observable } from 'mobx';
import get from 'lodash/get';

import getWeb3 from 'web3/getWeb3';

import { apiController } from 'controllers/ApiController';
import { controller } from 'controllers/RootController';

import { langService } from 'services/LangService';

import { arrayify, hexConcat, zeroPad } from 'utils/web3';
import AvatarMarketAbi from 'abi/AvatarMarket.json';
import AvatarTokenAbi from 'abi/AvatarToken.json';
// import AccessControlManagerAbi from 'abi/AccessControlManager.json';
import { sleep } from 'utils/sleep';

import { EProviders, EWalletLockStatus, EWalletName, EWalletStatus } from 'enum/web3';
import { selectedProviderStorage } from 'web3/SelectedProviderStorage';
import { currentProviderEvents } from 'web3/CurrentProviderEvents';
import { isMobileOrTablet } from 'utils/responsive';

class Web3Controller {
	public web3Inited = false;
	public walletStatus: EWalletStatus = EWalletStatus.NO_WALLET;
	public isProviderSet = false;
	public isRightNetwork = true;
	public web3InitInProgress = false;
	public selectedWeb3Provider: EProviders | null = null;
	public selectedWalletName: EWalletName | null = null;
	private walletLockStatus: EWalletLockStatus = EWalletLockStatus.UNOKNOWN;
	private web3: any = null;
	private currentNetworkId: string | null = null;
	private currentAccount: any = null;
	private accounts: any = null;
	private avatarMarketContract: any = null;
	private avatarTokenContract: any = null;
	// private accessControlManager: any = null;

	private contractInfo: { [key: string]: string } = {};
	private checkInterval: NodeJS.Timeout | null = null;

	constructor() {
		makeObservable(this, {
			isRightNetwork: observable,
			web3Inited: observable,
			walletStatus: observable,
			selectedWalletName: observable,
		});
		(window as any)['web3controller'] = this;
	}

	initWeb3Instance = async () => {
		try {
			this.contractInfo = await apiController.getContractInfo();
		} catch (error) {
			controller.toast.makeToast(
				langService.getTranslationByPath('errors', 'reloadError'),
				'error',
				{
					closeOnClick: false,
					autoClose: 10000,
				}
			);
			return;
		}
		// Предотвращаем ситуацию инициализации с преждевременным reset'ом
		if (!this.web3) return;
		// Get the contract instance.

		this.avatarMarketContract = new this.web3.eth.Contract(
			AvatarMarketAbi,
			this.getContractAddress('AvatarMarket')
		);
		this.avatarTokenContract = new this.web3.eth.Contract(
			AvatarTokenAbi,
			this.getContractAddress('AvatarToken')
		);
		// this.accessControlManager = new this.web3.eth.Contract(
		// 	AccessControlManagerAbi,
		// 	this.getContractAddress('AccessControlManager')
		// );
	};

	isPublicSaleStarted = async () =>
		this.needInit(async () => {
			return await this.avatarMarketContract.methods.publicSaleStarted().call();
		});

	buy = (address: string, count: number) =>
		this.needInit(async () => {
			const isPublicSaleStarted = await this.isPublicSaleStarted();

			return await this.executeMethod(
				this.avatarMarketContract,
				'buy',
				[address.toLowerCase(), count],
				{
					value:
						count *
						parseFloat(
							isPublicSaleStarted
								? await this.getPublicPrice()
								: await this.getPresalePrice()
						),
				}
			);
		});


	mintAvatars = (address: string, count: number) => {
		return this.needInit(async () => {
			return await this.executeMethod(this.avatarMarketContract, 'claim', [address.toLowerCase(), count]);
		})
	}

	growUp = (address: string, count: number) => {
		return this.needInit(async () => {
			return await this.executeMethod(this.avatarTokenContract, 'growUp', [address.toLowerCase()], {
				value:
					count *
					parseFloat(
						await this.getGrowUpPrice()
					),
			});
		})
	}

	initProvider = async () => {
		const providerFromLocalStorage = selectedProviderStorage.getProvider();
		const provider: EProviders | null = providerFromLocalStorage || this.selectedWeb3Provider;
		if (
			providerFromLocalStorage === EProviders.MEWConnect &&
			this.selectedWeb3Provider === null
		) {
			this.reset();
			selectedProviderStorage.removeProvider();
			await controller.currentUser.logout();
			return;
		}

		if (!this.web3 && !!provider && !this.web3InitInProgress) {
			this.web3InitInProgress = true;

			this.web3 = await getWeb3('execute', provider);

			if (this.web3) {
				if (this.web3.currentProvider._events && provider !== EProviders.Torus) {
					this.web3.currentProvider.on('accountsChanged', (accounts: string[]) => {
						if (!isMobileOrTablet()) {
							controller.currentUser.logout(true);
						}
	
						/* A hook to prevent side effect on mobile browsers.
						/* see the bug: https://jira.allmeinfra.xyz/browse/NOVATAR-766 */
						if (isMobileOrTablet() && accounts[0] !== this.currentAccount) {
							controller.currentUser.logout(true);
							document.location.replace('/');
						}
					});
				}

				await this.initWeb3Instance();
				this.isProviderSet = await this.getProviderState();
			} else {
				this.isProviderSet = false;
			}

			this.web3InitInProgress = false;
		}
	};

	selectProvider = async (provider: EProviders, walletName: EWalletName | null) => {
		controller.isGlobalLoading = true;
		controller.closeWalletSelectionModal();
		this.reset();

		this.selectedWalletName = walletName;

		if ((provider === EProviders.Common && !window['ethereum'] && !isMobileOrTablet())
		// || (walletName === EWalletName.Metamask && !window?.ethereum?.isMetaMask)
		) {
			controller.registration.openMetaMaskInstructions();
			controller.isGlobalLoading = false;
			return;
		}

		this.selectedWeb3Provider = provider;
		try {
			//Хак на случай, если пользователь свайпнет подпись в метамаске
			if (window.ethereum && isMobileOrTablet()) {
				setTimeout(() => {
					controller.isGlobalLoading = false;
				}, 15 * 1000);
			}

			await this.init();

			controller.currentUser.initWallet();
		} catch (error: any) {
			if (error?.message === 'Unlock MathWallet First!' || error?.code === -32002) {
				// controller.registration.openMetamaskLockedModal();
				// controller.toast.makeToast('Please login to your Metamask', 'warning');
			}
			console.info('rejected auth in wallet');
			this.resetControllerAndProvider();
		}
		controller.isGlobalLoading = false;
	};

	resetControllerAndProvider = async (): Promise<void> => {
		// this.clearCheckInterval();
		await currentProviderEvents.executeLogoutFromProvider(true);
		this.reset();
	};

	startCheckInterval = (): void => {
		if (this.checkInterval) return;
		console.info('StartCheckInterval');

		web3Controller.runChecks().then(() => {
			this.checkInterval = setInterval(web3Controller.runChecks, 600);
		});
	};

	// clearCheckInterval = (): void => {
	// 	if (this.checkInterval) {
	// 		clearInterval(this.checkInterval);
	// 		console.info('ClearCheckInterval');
	// 	}
	// };

	private runChecks = async () => {
		if (this.web3InitInProgress) return;

		// await this.initProvider();
		await this.walletLockCheck();
		await Promise.all([this.updateWalletStatus(), this.accountsCheck(), this.chainCheck()]);
	};

	getWeb3SelectedAddress = async (): Promise<string | null> => {
		const accounts = await this.getAccounts();
		const selectedAddress = accounts.length ? accounts[0] : null;
		this.currentAccount = selectedAddress;
		controller.currentUser.walletId = this.currentAccount;
		return this.currentAccount;
	};

	walletLockCheck = async (): Promise<void> => {
		if (!get(window, ['web3', 'currentProvider'], null)) {
			this.walletLockStatus = EWalletLockStatus.UNOKNOWN;
			return;
		}

		const isMathWallet = window?.ethereum?.isMathWallet ?? false;

		if (this.selectedWalletName === EWalletName.Metamask
				|| (this.selectedWalletName === EWalletName.MathWallet && !isMathWallet)
		) {
			const locked = await this.isMetaMaskLocked();
			const selectedAddress = await this.getWeb3SelectedAddress();

			if (locked && !selectedAddress) {
				this.walletLockStatus = EWalletLockStatus.LOCKED;
				return;
			}
		}

		this.walletLockStatus = EWalletLockStatus.UNLOCKED;
	};

	async enableProvider() {
		const locked = await this.isMetaMaskLocked();
		const isMathWallet = window?.ethereum?.isMathWallet ?? false;

		if (locked && this.selectedWalletName === EWalletName.Metamask) {
			this.web3InitInProgress = false;
			this.selectedWalletName = null;
			controller.registration.openMetamaskLockedModal();
			return;
		}
		if (locked && this.selectedWalletName === EWalletName.MathWallet && !isMathWallet) {
			this.web3InitInProgress = false;
			this.selectedWalletName = null;
			controller.registration.openDownloadMathWalletModal();
			return;
		}

		controller.registration.closeMetamaskLockedModal();
		controller.registration.closeDownloadMathWalletModal();
		await this.web3.currentProvider.enable();

		await sleep(300); // needs to show sign pop up without minimizing
	}

	async init() {
		this.walletStatus = EWalletStatus.CONNECTING;
		this.startCheckInterval();

		await this.initProvider();

		if (!this.isProviderSet) return;

		this.web3InitInProgress = true;
		await this.enableProvider();

		// Use web3 to get the user's accounts.
		if (!this.web3) return;
		const accounts = await this.web3.eth.getAccounts();

		this.accounts = accounts;
		this.currentAccount = this.accounts && (this.accounts[0] || null);

		this.web3InitInProgress = false;
		this.web3Inited = true;
	}

	reset = () => {
		selectedProviderStorage.removeProvider();
		this.web3Inited = false;
		this.walletStatus = EWalletStatus.NO_WALLET;
		this.isProviderSet = false;
		this.web3InitInProgress = false;
		this.selectedWeb3Provider = null;
		this.selectedWalletName = null;
		this.walletLockStatus = EWalletLockStatus.UNOKNOWN;
		this.web3 = null;
		this.currentNetworkId = null;
		this.currentAccount = null;
		this.accounts = null;
		this.contractInfo = {};
	};

	needInit = async (cb: () => Promise<any>) => {
		// init web3 if not yet
		if (!this.web3Inited || this.web3InitInProgress) await this.init();

		// show wallet instructions if metamask or other wallet is not enabled
		controller.registration.showInstructionsIfNotSetProvider();

		// check right walletId after init web3 and logout user if not
		const walletId = this.getCurrentWalletId();
		if (
			controller.currentUser.walletId === null ||
			!walletId ||
			walletId.toLowerCase() !== controller.currentUser.walletId.toLowerCase()
		) {
			await controller.currentUser.logout();
			return;
		}

		// check right network
		if (!this.checkIsRightNetwork()) {
			window.location.reload();
			return;
		}

		return cb();
	};

	isMetaMaskLocked = async () => {
		if (
			!!window['ethereum'] &&
			window['ethereum']['isMetaMask'] &&
			window['ethereum']['_metamask'] &&
			window['ethereum']['_metamask']['isUnlocked']
		) {
			const isMetamaskUnlocked = await window.ethereum._metamask.isUnlocked();
			return !isMetamaskUnlocked;
		}
		return false;
	};

	getAccounts = async (): Promise<string[]> => {
		try {
			const accounts = await this.web3.eth.getAccounts();
			return accounts;
			// return window.ethereum ? await window.ethereum.request({ method: 'eth_accounts' }) : [];
		} catch (e) {
			return [];
		}
	};

	accountsCheck = async (): Promise<void> => {
		if (!controller.currentUser.walletId) return;
		const currentWeb3Account = this.getCurrentWalletId();
		if (currentWeb3Account?.toUpperCase() !== controller.currentUser.walletId.toUpperCase()) {
			controller.currentUser.logout(!(window.ethereum && isMobileOrTablet())).then();
		}
	};

	updateWalletStatus = async () => {
		if (this.walletLockStatus === EWalletLockStatus.LOCKED) {
			this.walletStatus = EWalletStatus.LOCKED;
			return;
		}
		const accounts = await this.getAccounts();

		if (
			accounts.length &&
			accounts[0].toUpperCase() === controller.currentUser.walletId?.toUpperCase()
		) {
			this.walletStatus = EWalletStatus.CONNECTED;
			return;
		}

		this.walletStatus = EWalletStatus.NO_WALLET;
	};

	chainCheck = async (): Promise<void> => {
		if (!(await this.checkIsRightNetwork())) {
			//window.location.reload();
		}
	};

	checkIsRightNetwork = async (): Promise<boolean> => {
		this.currentNetworkId = await this.getCurrentNetworkId();
		if (this.currentNetworkId === null) return false;
		this.isRightNetwork = this.currentNetworkId === controller.appSettings?.network.id;
		return this.isRightNetwork;
	};

	getContractAddress = (contractName: string): string => {
		if (!this.contractInfo || !this.contractInfo[contractName])
			throw new Error(`Contract not found ${contractName}`);

		return this.contractInfo[contractName];
	};

	getGasCost = async (): Promise<string> => {
		return this.web3.eth.getGasPrice();
	};

	getPresalePrice = async () =>
		this.needInit(async () => {
			return await this.avatarMarketContract.methods.presalePrice().call();
		});

	getPublicPrice = async () =>
		this.needInit(async () => {
			return await this.avatarMarketContract.methods.publicPrice().call();
		});

	getGrowUpPrice = async () =>
		this.needInit(async () => {
			return await this.avatarTokenContract.methods.priceOfGrowingUp().call();
		});

	getCurrentWalletId = (): string | null => {
		if (!this.currentAccount) return null;
		return this.currentAccount.toUpperCase();
	};

	getProviderState = async (): Promise<boolean> => {
		try {
			if (get(window, ['ethereum', 'isMathWallet'], false)) {
				return true;
			}
			if (!this.web3) {
				return false;
			}
			await this.web3.eth.net.isListening();
			return true;
		} catch (e) {
			console.error(e);
			return false;
		}
	};

	getCurrentNetworkId = async (): Promise<string | null> => {
		// Mainnet id - 1
		// Ropsten id - 3
		try {
			return (await this.web3.eth.net.getId()).toString();
		} catch (error) {
			return null;
		}
	};

	convertPriceData = ({
		startPrice,
		endPrice,
		period,
	}: {
		startPrice: string;
		endPrice: string;
		period: number;
	}): string => {
		const startingPrice = this.web3.utils.bytesToHex(
			zeroPad(arrayify(parseInt(this.convertEthToWei(startPrice))), 32)
		);
		const finalPrice = this.web3.utils.bytesToHex(
			zeroPad(arrayify(parseInt(this.convertEthToWei(endPrice))), 32)
		);
		const priceChangePeriod = this.web3.utils.bytesToHex(zeroPad(arrayify(period), 32));

		return hexConcat([startingPrice, finalPrice, priceChangePeriod]);
	};

	async signMessage(message: string) {
		return this.web3.eth.personal.sign(message, this.getCurrentWalletId(), message);
	}

	//-------------
	// web3 methods
	//-------------

	checkIfUserAbleToPay = async (priceInWei: number) => {
		const balance = await this.web3.eth.getBalance(this.getCurrentWalletId());
		if (balance <= priceInWei) {
			throw new Error("{ code: -32000, message: 'insufficient funds' }");
		}
	};

	executeMethod = async (
		contract: any,
		method: string,
		params: any[],
		options: any = {},
		estimationOnly = false
	): Promise<any> => {
		const func = contract.methods[method];
		const opts = { from: this.getCurrentWalletId(), ...options };
		const estimatedGas = await func(...params).estimateGas(opts);

		if (estimationOnly) {
			return estimatedGas;
		}

		await this.checkIfUserAbleToPay(estimatedGas);
		const data = {
			to: params[0] || '',
			buyer: params[0] || '',
		};

		return await func(...params)
			.send(opts)
			.on('transactionHash', async (hash: string) => {
				if (controller.currentUser.isRegistered()) {
					await apiController.transactionStarted(hash, JSON.stringify(data));
				}
			});
	};

	convertEthToWei = (eth: string | number): string => {
		const ethValue = typeof eth === 'string' ? parseFloat(eth) : eth;
		return this.web3.utils.toWei(ethValue + '');
	};
}

export const web3Controller = new Web3Controller();
