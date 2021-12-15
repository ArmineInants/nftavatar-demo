import { action, makeObservable, observable } from 'mobx';

export class DragonReportFormController {
	textFieldValue = '';
	isValidForm = true;

	minTextFieldLength = 1;
	maxTextFieldLength = 500;

	constructor() {
		makeObservable(this, {
			textFieldValue: observable,
			isValidForm: observable,
			setTextFieldValue: action,
			validate: action,
			reset: action,
		});
	}

	setTextFieldValue = (value: string): void => {
		if (value.length > this.maxTextFieldLength) {
			this.textFieldValue = value.slice(0, this.maxTextFieldLength);
		} else {
			this.textFieldValue = value;
		}
		this.validate();
	};

	validate = (): void => {
		if (this.textFieldValue.length === 0) {
			this.isValidForm = true;
			return;
		}

		this.isValidForm =
			this.textFieldValue.length >= this.minTextFieldLength &&
			this.textFieldValue.length <= this.maxTextFieldLength;

		if (/[а-яА-ЯёЁ]/g.test(this.textFieldValue)) {
			this.isValidForm = false;
		}
	};

	reset = (): void => {
		this.textFieldValue = '';
		this.isValidForm = false;
	};
}
