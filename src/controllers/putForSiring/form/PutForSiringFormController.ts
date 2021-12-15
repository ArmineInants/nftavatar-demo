import { makeAutoObservable, reaction } from 'mobx';
import { isInteger } from 'lodash';

interface ISellDragonControllerForm {
	startPrice: string;
	endPrice: string;
	duration: string;
}

export class PutForSiringFormController {
	draftStartPrice = '0.001';
	draftEndPrice = '0.001';
	draftDuration = '0.5';

	formValidationState: {
		startPrice: boolean;
		endPrice: boolean;
		duration: boolean;
	};

	constructor(form?: ISellDragonControllerForm) {
		this.formValidationState = {
			startPrice: true,
			endPrice: true,
			duration: true,
		};

		if (form) {
			this.draftStartPrice = form.startPrice.toString();
			this.draftEndPrice = form.endPrice.toString();
			this.draftDuration = form.duration.toString();
		}

		makeAutoObservable(this);

		reaction(
			() => [this.draftStartPrice, this.draftEndPrice, this.draftDuration],
			() => {
				this.formValidationState.startPrice = this.isStartPriceValid(this.draftStartPrice);
				this.formValidationState.endPrice = this.isEndPriceValid(this.draftEndPrice);
				this.formValidationState.duration = this.isDurationValid(this.draftDuration);
			}
		);
	}

	isStartPriceValid = (value: string): boolean => {
		return value !== '' && Number(value) >= 0.001 && isInteger(Number(value) / 0.001);
	};

	isEndPriceValid = (value: string): boolean => {
		return value !== '' && Number(value) >= 0.001 && isInteger(Number(value) / 0.001);
	};

	isDurationValid = (value: string): boolean => {
		return (
			value !== '' &&
			Number(value) % 0.5 === 0 &&
			Number(value) >= 0.0 &&
			Number(value) <= 100
		);
	};

	changeDraftStartPrice = (value: string): void => {
		if (Number(value) < 0) return;
		this.draftStartPrice = value;
	};

	changeDraftEndPrice = (value: string): void => {
		if (Number(value) < 0) return;
		this.draftEndPrice = value;
	};

	changeDraftDuration = (value: string): void => {
		if (Number(value) < 0) return;
		this.draftDuration = value;
	};
	reset = (): void => {
		this.draftStartPrice = '0.001';
		this.draftEndPrice = '0.001';
		this.draftDuration = '1';

		this.formValidationState = {
			startPrice: true,
			endPrice: true,
			duration: true,
		};
	};
}
