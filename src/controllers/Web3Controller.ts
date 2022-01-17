import { makeObservable, observable } from 'mobx';
import { get } from 'lodash';

import getWeb3 from 'web3/getWeb3';

import { apiController } from 'controllers/ApiController';
import { controller } from 'controllers/RootController';

import { langService } from 'services/LangService';

import { arrayify, hexConcat, zeroPad } from 'utils/web3';
import { sleep } from 'utils/sleep';

import { EProviders, EWalletLockStatus, EWalletName, EWalletStatus } from 'enum/web3';
import { selectedProviderStorage } from 'web3/SelectedProviderStorage';
import { currentProviderEvents } from 'web3/CurrentProviderEvents';
import { isMobileOrTablet } from 'utils/responsive';

import { EDragonType } from 'enum/web3';

// import { convertWeiToEth } from 'utils/web3';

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
	private dragonCreatorContract: any = null;
	private dragonArenaContract: any = null;
	private dragonTokenContract: any = null;
	private dragonMarketContract: any = null;
	private eggTokenContract: any = null;
	private eggMarketContract: any = null;

	private contractInfo: { [key: string]: string } = {};
	private isWindowLoaded = false;
	private checkInterval: NodeJS.Timeout | null = null;

	constructor() {
		this.windowLoadListener();
		makeObservable(this, {
			isRightNetwork: observable,
			web3Inited: observable,
			walletStatus: observable,
			selectedWalletName: observable,
		});
		(window as any)['web3controller'] = this;
	}

	initWeb3Instance = async () => {
		let contractInfo;
		try {
			contractInfo = await apiController.getContractInfo();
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
		this.contractInfo = contractInfo;
	};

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

			this.web3 = await getWeb3(this.isWindowLoaded ? 'execute' : 'addListener', provider);
			if (this.web3) {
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
		if (provider === EProviders.Common && !window['ethereum'] && !isMobileOrTablet()) {
			controller.registration.openMetaMaskInstructions();
			controller.isGlobalLoading = false;
			return;
		}

		this.selectedWeb3Provider = provider;
		try {
			await this.init();
			await controller.currentUser.startAction();
			controller.isGlobalLoading = false;
		} catch (error: any) {
			if (error?.message === 'Unlock MathWallet First!') {
				controller.toast.makeToast(
					langService.getTranslationByPath('errors', 'unlockMathwallet')
				);
			}
			console.info('rejected auth in wallet');
			this.resetControllerAndProvider();
			controller.isGlobalLoading = false;
		}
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
		return this.currentAccount;
	};

	walletLockCheck = async (): Promise<void> => {
		if (!get(window, ['web3', 'currentProvider'], null)) {
			this.walletLockStatus = EWalletLockStatus.UNOKNOWN;
			return;
		}
		const locked = await this.isMetaMaskLocked();
		const selectedAddress = await this.getWeb3SelectedAddress();

		if (!locked || !!selectedAddress) {
			this.walletLockStatus = EWalletLockStatus.UNLOCKED;
		} else {
			this.walletLockStatus = EWalletLockStatus.LOCKED;
		}
	};

	async enableProvider() {
		await this.web3.currentProvider.enable();

		await sleep(300); // needs to show sign pop up without minimizing
	}

	async init() {
		this.startCheckInterval();

		await this.initProvider();

		if (!this.isProviderSet) return;

		this.web3InitInProgress = true;
		await this.enableProvider();

		// Use web3 to get the user's accounts.
		const accounts = await this.web3.eth.getAccounts();

		this.accounts = accounts;
		this.currentAccount = this.accounts && (this.accounts[0] || null);
		console.info('this.currentAccount ', this.currentAccount);

		this.web3InitInProgress = false;
		this.web3Inited = true;
	}

	reset = () => {
		selectedProviderStorage.removeProvider();
		this.web3Inited = false;
		this.walletStatus = EWalletStatus.NO_WALLET;
		this.isProviderSet = false;
		// this.isRightNetwork = true;
		this.web3InitInProgress = false;
		this.selectedWeb3Provider = null;
		this.selectedWalletName = null;
		this.walletLockStatus = EWalletLockStatus.UNOKNOWN;
		this.web3 = null;
		this.currentNetworkId = null;
		this.currentAccount = null;
		this.accounts = null;
		this.dragonCreatorContract = null;
		this.dragonArenaContract = null;
		this.dragonTokenContract = null;
		this.dragonMarketContract = null;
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
			controller.currentUser.logout().then();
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

	private windowLoadListener = (): void => {
		window.addEventListener('load', () => {
			this.isWindowLoaded = true;
		});
	};

	//-------------
	// web3 methods
	//-------------

	executeMethod = async (
		contract: any,
		method: string,
		params: any[],
		options: any = {}
	): Promise<any> => {
		const func = contract.methods[method];
		const opts = { from: this.getCurrentWalletId(), ...options };
		const estimatedGas = await func(...params).estimateGas(opts);
		const balance = await this.web3.eth.getBalance(this.getCurrentWalletId());
		if (estimatedGas > balance) {
			throw new Error("{ code: -32000, message: 'insufficient funds' }");
		}
		return await func(...params)
			.send(opts)
			.on('transactionHash', async (hash: string) => {
				await apiController.transactionStarted(hash);
			});
	};

	issueDragon = (genome: string, receiverWalletAddress: string) =>
		this.needInit(async () => {
			return await this.dragonCreatorContract.methods
				.issue(genome, receiverWalletAddress)
				.send({ from: this.getCurrentWalletId(), gas: 800000 });
		});

	dragonInfo = async (dragonId: string) =>
		this.needInit(async () => {
			return await this.dragonTokenContract.methods.dragonInfo(dragonId).call();
		});

	calculateBreedCost = async (dragon1Id: string, dragon2Id: string): Promise<number> => {
		const prices = [0.003, 0.005, 0.008, 0.01, 0.015, 0.02, 0.025, 0.03, 0.035, 0.04];

		const dragon1IdInfo = await this.dragonInfo(dragon1Id);
		const dragon2IdInfo = await this.dragonInfo(dragon2Id);

		const dragon1Genes = dragon1IdInfo.genes;
		const dragon2Genes = dragon2IdInfo.genes;

		const dragon1Core = this.web3.utils.toHex(dragon1Genes).slice(2, -11).toUpperCase();
		const dragon2Core = this.web3.utils.toHex(dragon2Genes).slice(2, -11).toUpperCase();

		const dragon1CoreAsArray = dragon1Core.split('');
		const dragon2CoreAsArray = dragon2Core.split('');

		let not0GenesCounter = 0;

		for (const [index, gen] of dragon1CoreAsArray.entries()) {
			if (gen !== '0' && dragon2CoreAsArray[index] !== '0') {
				not0GenesCounter += 1;
			}
		}

		return prices[not0GenesCounter];
	};

	startFight = (fightId: string) =>
		this.needInit(
			async () => await this.executeMethod(this.dragonArenaContract, 'startFight', [fightId])
		);

	pushDragonToArena = (dragonId: string) =>
		this.needInit(async () => {
			return await this.executeMethod(this.dragonTokenContract, 'safeTransferFrom', [
				this.getCurrentWalletId()?.toLowerCase(),
				this.getContractAddress('DragonArena'),
				dragonId,
			]);
		});

	salePriceOf = (dragonId: string) => this.dragonMarketContract.methods.priceOf(dragonId).call();

	putForSale = (
		dragonId: string,
		priceData: {
			startPrice: string;
			endPrice: string;
			period: number;
		}
	) =>
		this.needInit(async () => {
			const data = this.convertPriceData(priceData);
			return await this.executeMethod(this.dragonTokenContract, 'safeTransferFrom', [
				this.getCurrentWalletId()?.toLowerCase(),
				this.getContractAddress('DragonMarket'),
				dragonId,
				data,
			]);
		});

	withdrawFromSale = (dragonId: string) =>
		this.needInit(async () => {
			return await this.executeMethod(this.dragonMarketContract, 'withdraw', [dragonId]);
		});

	convertEthToWei = (eth: string | number): string => {
		const ethValue = typeof eth === 'string' ? parseFloat(eth) : eth;
		return this.web3.utils.toWei(ethValue + '');
	};

	putEggForSale = (eggId: string) =>
		this.needInit(async () => {
			return await this.executeMethod(this.eggTokenContract, 'safeTransferFrom', [
				this.getCurrentWalletId()?.toLowerCase(),
				this.getContractAddress('EggMarket'),
				eggId,
			]);
		});

	withdrawEggFromSale = (eggId: string) =>
		this.needInit(async () => {
			return await this.executeMethod(this.eggMarketContract, 'withdraw', [eggId]);
		});

	isPublicSaleStarted = async () =>
		this.needInit(async () => {
			return await this.eggMarketContract.methods.publicSaleStarted().call();
		});

	buyEgg = (dragonType: EDragonType, address: string, count: number) =>
		this.needInit(async () => {
			const isPublicSaleStarted = await this.isPublicSaleStarted();

			return await this.executeMethod(
				this.eggMarketContract,
				'buy',
				[dragonType, address, count],
				{
					value:
						count *
						parseFloat(
							isPublicSaleStarted
								? await this.getPublicEggPrice(dragonType)
								: await this.getPresalePrice(dragonType)
						),
				}
			);
		});

	getPresalePrice = async (dragonType: EDragonType) =>
		this.needInit(async () => {
			return await this.eggMarketContract.methods.presalePrice(dragonType).call();
		});

	getPublicEggPrice = async (dragonType: EDragonType) =>
		this.needInit(async () => {
			return await this.eggMarketContract.methods.publicPrice(dragonType).call();
		});

	hatchEgg = (eggId: string) =>
		this.needInit(async () => {
			return await this.eggTokenContract.methods
				.hatch(eggId)
				.send({ from: this.getCurrentWalletId() });
		});
}

export const web3Controller = new Web3Controller();
