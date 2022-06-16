import { makeAutoObservable } from 'mobx';
import React from 'react';

export class ModalTemplateController {
	isOpenedModal = false;
	currentImage = 1;
	content: any = '';

	constructor() {
		makeAutoObservable(this);
	}

	openModal = (): void => {
		this.isOpenedModal = true;
	};

	closeModal = (): void => {
		this.isOpenedModal = false;
	};

	setContent = (content: React.ReactNode | string): void => {
		this.content = content;
	};
}
