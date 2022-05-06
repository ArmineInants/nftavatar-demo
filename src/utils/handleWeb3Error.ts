import { langService } from 'services/LangService';
import { controller } from 'controllers/RootController';

export const handleWeb3Error = (e: { code: number; message: string } | any) => {
	if (e.code === -32000) {
		controller.toast.makeToast(
			langService.getTranslationByPath('errors', 'insufficientFunds'),
			'error'
		);
		return;
	}
	if (e.code === -32603 && e.message.search('underprice') !== -1) {
		controller.toast.makeToast(
			langService.getTranslationByPath('errors', 'pricesChange'),
			'error'
		);
		return;
	}

	if (e.message.search('per user') !== -1) {
		controller.toast.makeToast(
			'We are sorry, this transaction cannot be completed, you reached your limit of 5 Novatars per wallet',
			'error'
		);
		return;
	}

	if (e.message.search('total allowed presale exceeded') !== -1) {
		controller.toast.makeToast(
			String(controller.home.reserveController.presale.price).substring(3) === '9' ? 'There are no Novatars left in this sales round, stay tuned to get your Novatar in the next round coming soon!' : 'There are no Novatars left in this sales phase, stay tuned to get your Novatar in the next round!',
			'warning'
		);
		return;
	}

	if (e.message.search('exceed total allowed presale count') !== -1) {
		controller.toast.makeToast(
			'We are sorry, there are not enough Novatars left, please try a lower quantity!',
			'error'
		);
		return;
	}

	if (e.code === 4001) {
		// User denied
		return;
	}
	console.error(e);
	controller.toast.makeToast(langService.getTranslationByPath('errors', 'commonError'), 'error');
};
