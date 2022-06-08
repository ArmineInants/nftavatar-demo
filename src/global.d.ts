import Web3 from 'web3';
import * as global from 'global';

declare global {
	module '*.pdf'
	module '*.mp4'

	interface Window extends global {
		ethereum: any
		Sentry: any
		web3: Web3
	}
}

export {};
