import { SELECTED_PROVIDER } from 'constants/web3';
import { EProviders } from 'enum/web3';
import { controller } from 'controllers/RootController';

class SelectedProviderStorage {
	public setProvider = (provider: EProviders): void => {
		controller.storage.setItem(SELECTED_PROVIDER, provider);
	};

	public getProvider = (): EProviders | null => {
		return controller.storage.getItem(SELECTED_PROVIDER) as EProviders;
	};

	public removeProvider = (): void => {
		controller.storage.removeItem(SELECTED_PROVIDER);
	};
}

export const selectedProviderStorage = new SelectedProviderStorage();
