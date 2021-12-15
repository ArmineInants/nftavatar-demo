import { makeAutoObservable, reaction } from 'mobx';

import { bioRegexp, bioRegexp2, dragonNameRegexp } from 'constants/validation';

interface IDragonControllerSettings {
	name: string;
	biography: string;
}

export class DragonSettingsFormController {
	draftName = '';
	draftBiography = '';

	formValidationState: {
		name: boolean;
		biography: boolean;
	};

	constructor(settings?: IDragonControllerSettings) {
		this.formValidationState = {
			name: true,
			biography: true,
		};

		if (settings) {
			this.draftName = settings.name;
			this.draftBiography = settings.biography;
		}
		makeAutoObservable(this);

		reaction(
			() => [this.draftName, this.draftBiography],
			() => {
				this.formValidationState.name = this.isNameValid(this.draftName);
				this.formValidationState.biography = this.isBiographyValid(this.draftBiography);
			}
		);
	}

	isBiographyValid = (bio: string): boolean => {
		return bio.length <= 500 && !bioRegexp.test(bio) && bioRegexp2.test(bio);
	};

	isNameValid = (name: string): boolean => {
		return dragonNameRegexp.test(name);
	};

	changeDraftName = (newName: string): void => {
		if (!newName) this.draftName = newName;
		if (this.isNameValid(newName)) this.draftName = newName;
	};

	changeDraftBiography = (newBiography: string): void => {
		if (!newBiography) this.draftBiography = newBiography;
		if (this.isBiographyValid(newBiography)) this.draftBiography = newBiography;
	};

	reset = (): void => {
		this.draftName = '';
		this.draftBiography = '';

		this.formValidationState = {
			name: true,
			biography: true,
		};
	};
}
