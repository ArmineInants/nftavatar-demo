import { RootController } from 'controllers/RootController';
import { makeAutoObservable } from 'mobx';
import { DragonListController } from 'controllers/dragon/DragonListController';
import { EDragonSort, EDragonType, ESortDirection, IDragonListParams } from 'interfaces/Dragon';
import { dragonListParamsToUrlParams } from 'utils/url';
import { ERoute } from 'enum/route';
import { EDragonStatus } from 'enum/DragonStatus';
import { dragonsLimit } from 'constants/layout';

export class CatalogController {
	root: RootController;
	listController: DragonListController;
	catalogRoute: ERoute;

	constructor({
		root,
		catalogRoute,
		listControllerParams,
	}: {
		root: RootController;
		catalogRoute: ERoute;
		listControllerParams?: IDragonListParams;
	}) {
		this.root = root;
		this.catalogRoute = catalogRoute;
		this.listController = new DragonListController({
			root: this.root,
			hooks: { onParamsChange: this.onParamsChange },
			params: { ...listControllerParams, limit: dragonsLimit },
			goalFilterOtherValues: [EDragonStatus.None],
		});
		makeAutoObservable(this);
	}

	onParamsChange = (newParams: IDragonListParams): void => {
		const newSearchParams = dragonListParamsToUrlParams(newParams);
		this.root.router.changePage(this.catalogRoute + '?' + newSearchParams);
	};

	setSearchParams = async (params: { [key: string]: string }): Promise<void> => {
		const searchParams: IDragonListParams = {};
		this.listController.resetParamsToInitial();
		if (params.search) {
			searchParams.search = params.search;
		}
		if (params.typeFilter) {
			searchParams.typeFilter = params.typeFilter.split(',') as EDragonType[];
		}
		if (params.status) {
			searchParams.status = params.status.split(',') as EDragonStatus[];
		}
		if (params.attr) {
			searchParams.attr = params.attr;
			this.listController.draftAttributes = this.listController.parseAttributes(params.attr);
		}
		if (params.priceFrom) {
			searchParams.priceFrom = params.priceFrom;
		}
		if (params.priceTo) {
			searchParams.priceTo = params.priceTo;
		}
		if (params.winsFrom) {
			searchParams.winsFrom = +params.winsFrom;
		}
		if (params.winsTo) {
			searchParams.winsTo = +params.winsTo;
		}
		if (params.birthFrom) {
			searchParams.birthFrom = JSON.parse(params.birthFrom);
		}
		if (params.birthTo) {
			searchParams.birthTo = JSON.parse(params.birthTo);
		}
		if (params.page) {
			searchParams.page = parseInt(params.page);
		}
		if (params.sortBy) {
			searchParams.sortBy = params.sortBy as EDragonSort;
		}
		if (params.sortDirection) {
			searchParams.sortDirection = params.sortDirection as ESortDirection;
		}
		if (params.limit) {
			searchParams.limit = parseInt(params.limit);
		}
		if (params.breedWith) {
			searchParams.breedWith = params.breedWith;
		}
		this.listController.setParams(searchParams, false);
		await this.listController.load({ isForceLoad: true });
	};
}
