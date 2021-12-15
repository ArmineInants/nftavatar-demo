import Portis from '@portis/web3';

class ProviderInstances {
	public portis: Portis | null;

	constructor() {
		this.portis = null;
	}
}

export const providerInstances = new ProviderInstances();
