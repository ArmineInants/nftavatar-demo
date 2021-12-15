import Web3 from 'web3';

declare global {
	module '*.pdf';
	module '*.mp4';
	interface Window {
		ethereum: any;
		web3: Web3;
	}
}

export {};
