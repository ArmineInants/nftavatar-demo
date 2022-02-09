import { ToastBody } from 'components/utils/ToastBody/ToastBody';
import { toast, ToastOptions } from 'react-toastify';

const getColorFromType = (type: 'success' | 'date' | 'info' | 'warning' | 'error') => {
	switch (type) {
		case 'error':
			return '#F44336';
		case 'info':
			return '#56CCF2';
		case 'warning':
			return '#FFA726';
		default:
			return '#66BB6A';
	}
};

const getBackgroundColorFromType = (type: 'success' | 'date' | 'info' | 'warning' | 'error') => {
	switch (type) {
		case 'error':
			return '#1F133E';
		case 'info':
			return '#16174A';
		case 'warning':
			return '#1F1640';
		default:
			return '#171743';
	}
};

const getBodyColorFromType = (type: 'success' | 'date' | 'info' | 'warning' | 'error') => {
	switch (type) {
		case 'error':
			return '#F4C7C7';
		case 'info':
			return '#B8E7FB';
		case 'warning':
			return '#FFE2B7';
		default:
			return '#CCE8CD';
	}
};

export class ToastController {
	makeToast = (
		text: any,
		type: 'success' | 'date' | 'info' | 'warning' | 'error' = 'success',
		toastOptions?: ToastOptions
	): void => {
		toast(ToastBody({ text, type }), {
			...toastOptions,
			progressStyle: { background: getColorFromType(type) },
			style: { background: getBackgroundColorFromType(type) },
			bodyStyle: { color: getBodyColorFromType(type) },
		});
	};
}
