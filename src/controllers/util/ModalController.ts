export class ModalController {
	private onCancelMethods: (() => void)[] = [];
	openedModals: (React.ReactElement | string)[] = [];

	public addOnCancelMethod = (method: () => void): void => {
		if (this.onCancelMethods.includes(method))
			throw new Error('This method is already contained in onCancelMethods');
		this.onCancelMethods.push(method);
	};

	public removeOnCancelMethod = (paramMethod: () => void): void => {
		this.onCancelMethods = this.onCancelMethods.filter((method) => method !== paramMethod);
	};

	public closeAllModals = (): void => {
		for (let i = 0; i < this.onCancelMethods.length; i++) {
			this.onCancelMethods[i]();
		}
	};

	public closeLastModal = (): void => {
		this.onCancelMethods.length && this.onCancelMethods[this.onCancelMethods.length - 1]();
	};

	public addOpenedModal = (element: React.ReactElement | string): void => {
		this.openedModals.push(element);
	};

	public removeOpenedModal = (element: React.ReactElement | string): void => {
		this.openedModals = this.openedModals.filter((el) => {
			return el !== element;
		});
	};
}
