import { makeAutoObservable } from 'mobx';
import { RootController } from 'controllers/RootController';
import { CatalogController } from 'controllers/util/CatalogController';
import { ERoute } from 'enum/route';
import { EDragonStatus } from 'enum/DragonStatus';
import { dragonsLimit } from 'constants/layout';
import { EDragonSort, ESortDirection, IDragonListParams } from 'interfaces/Dragon';
import { IParamsResult } from 'interfaces/Navigation';

const WAITING_DRAGON_LIST_PARAMS: IDragonListParams = {
	page: 1,
	from: 1,
	limit: dragonsLimit,
	sortBy: EDragonSort.PRICE,
	sortDirection: ESortDirection.ASC,
	search: '',
	typeFilter: [],
	status: [EDragonStatus.Selling],
	breedWith: '',
};

export class MarketplaceCatalogController {
	root: RootController;
	catalog?: CatalogController;
	isInited = false;
	constructor(root: RootController) {
		this.root = root;
		makeAutoObservable(this);
	}

	init = async (params: IParamsResult): Promise<void> => {
		if (!this.isInited) {
			this.catalog = new CatalogController({
				root: this.root,
				catalogRoute: ERoute.Marketplace,
				listControllerParams: {
					...WAITING_DRAGON_LIST_PARAMS,
				},
			});
		}
		if (!this.catalog) return;
		this.catalog.listController.itemIds = [];
		this.catalog.listController.toggleOpenedFilter(null);
		await this.catalog.setSearchParams(params);
		this.isInited = true;
	};
}
