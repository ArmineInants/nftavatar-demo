import { action, makeObservable, observable } from 'mobx';

export class UserProfileReportFormController {
	textFieldValue = '';
	isValidForm = false;

	minTextFieldLength = 2;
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
		const regexp = /[a-z]/i;

		this.isValidForm =
			(this.textFieldValue.length >= this.minTextFieldLength &&
				this.textFieldValue.length <= this.maxTextFieldLength) ||
			(this.textFieldValue.length === 1 && regexp.test(this.textFieldValue));
	};

	reset = (): void => {
		this.textFieldValue = '';
		this.isValidForm = false;
	};
}
