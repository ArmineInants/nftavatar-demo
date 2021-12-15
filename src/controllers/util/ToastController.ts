import { ToastBody } from 'components/utils/ToastBody/ToastBody';
import { toast, ToastOptions } from 'react-toastify';

export class ToastController {
	makeToast = (
		text: any,
		type: 'success' | 'error' = 'success',
		toastOptions?: ToastOptions
	): void => {
		toast(ToastBody({ text, type }), toastOptions);
	};
}
