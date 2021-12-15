import { RootController } from 'controllers/RootController';

export class AnalyticsController {
	constructor(root: RootController) {
		(window as any).dataLayer = (window as any).dataLayer || [];
	}

	sendEvent(eventName: string, props?: any) {
		(window as any).dataLayer.push({
			event: eventName,
			...props,
		});
	}
}
