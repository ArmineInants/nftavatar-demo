import { EPageStatuses } from 'enum/pageStatus';

export class PageController {
	public loadingStatus = EPageStatuses.IDLE;

	changePageStatus = (status: EPageStatuses): void => {
		this.loadingStatus = status;
	};

	isPageNotFound = (): boolean => this.loadingStatus === EPageStatuses.NOT_FOUND;
}
