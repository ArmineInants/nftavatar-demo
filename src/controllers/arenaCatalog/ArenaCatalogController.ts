import { makeAutoObservable } from 'mobx';
import { RootController } from 'controllers/RootController';
import { CatalogController } from 'controllers/util/CatalogController';
import { EDragonSort, ESortDirection } from 'interfaces/Dragon';
import { ERoute } from 'enum/route';
import { dragonsLimit } from 'constants/layout';
import { EDragonStatus } from 'enum/DragonStatus';

const WAITING_DRAGON_LIST_PARAMS = {
	page: 1,
	from: 1,
	limit: dragonsLimit,
	sortBy: EDragonSort.WON,
	sortDirection: ESortDirection.ASC,
	search: '',
	typeFilter: [],
	status: [EDragonStatus.InArena],
	breedWith: '',
};

export class ArenaCatalogController {
	root: RootController;
	catalog: CatalogController;

	constructor(root: RootController) {
		this.root = root;
		this.catalog = new CatalogController({
			root: this.root,
			catalogRoute: ERoute.ArenaWaitingFighters,
			listControllerParams: WAITING_DRAGON_LIST_PARAMS,
		});
		makeAutoObservable(this);
	}
}
