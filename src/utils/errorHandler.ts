import { langService } from 'services/LangService';
import { controller } from 'controllers/RootController';
import throttle from 'lodash/throttle';

const throttledInternetConnection = throttle(
	() => {
		controller.toast.makeToast(
			langService.getTranslationByPath('errors', 'internetConnection'),
			'error',
			{
				pauseOnFocusLoss: false,
				pauseOnHover: false,
			}
		);
	},
	20000,
	{ trailing: false }
);

export const commonNetworkError = (e: any) => {
	console.error(e);
	if (e && e.message) {
		switch (e.message) {
			case 'Network Error': {
				return throttledInternetConnection();
			}
		}
	}
	controller.toast.makeToast(langService.getTranslationByPath('errors', 'commonError'), 'error', {
		pauseOnFocusLoss: false,
	});
};
