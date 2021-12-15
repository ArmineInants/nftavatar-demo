import { makeAutoObservable, reaction } from 'mobx';
import { bioRegexp, bioRegexp2 } from 'constants/validation';

interface IDragonEggControllerSettings {
	biography: string;
}

export class DragonEggSettingsFormController {
	draftBiography = '';

	formValidationState: {
		biography: boolean;
	};

	constructor(settings?: IDragonEggControllerSettings) {
		this.formValidationState = {
			biography: true,
		};

		if (settings) {
			this.draftBiography = settings.biography;
		}
		makeAutoObservable(this);

		reaction(
			() => this.draftBiography,
			() => {
				this.formValidationState.biography = this.isBiographyValid(this.draftBiography);
			}
		);
	}

	isBiographyValid = (bio: string): boolean => {
		return bio.length <= 500 && !bioRegexp.test(bio) && bioRegexp2.test(bio);
	};

	changeDraftBiography = (newBiography: string): void => {
		if (!newBiography) this.draftBiography = newBiography;
		if (this.isBiographyValid(newBiography)) this.draftBiography = newBiography;
	};

	reset = (): void => {
		this.draftBiography = '';

		this.formValidationState = {
			biography: true,
		};
	};
}
