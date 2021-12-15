import { makeObservable, observable, reaction } from 'mobx';

import { PageController } from 'controllers/PageController';
import { controller, RootController } from 'controllers/RootController';
import { DragonEggSettingsFormController } from 'controllers/dragonEgg/settings/DragonEggSettingsFormController';
import { EPageStatuses } from 'enum/pageStatus';

export class DragonEggPageController extends PageController {
	root: RootController;
	form: DragonEggSettingsFormController;

	eggId: string;
	bioShowInput = false;

	constructor(dragonId: string) {
		super();

		this.root = controller;

		this.eggId = dragonId;

		makeObservable(this, {
			loadingStatus: observable,
			bioShowInput: observable,
		});

		this.form = new DragonEggSettingsFormController();

		this._initForm();
	}

	private _initForm = async () => {
		const egg = await this.root.getEgg(this.eggId);

		if (!egg) {
			return;
		}

		this.form = new DragonEggSettingsFormController({
			biography: egg.biography,
		});

		reaction(
			() => egg.biography,
			() => egg.biography && (this.form.draftBiography = egg.biography)
		);
	};

	loadEgg = async (): Promise<void> => {
		this.changePageStatus(EPageStatuses.LOADING);

		const egg = await this.root.getEgg(this.eggId, true);

		this.changePageStatus(egg ? EPageStatuses.SUCCESS : EPageStatuses.NOT_FOUND);
	};

	setBiography = async (): Promise<void> => {
		if (!this.form.formValidationState.biography) return;

		const egg = await this.root.getEgg(this.eggId);

		await egg?.setBiography(this.form.draftBiography);
	};

	resetForm = (): void => {
		this.bioShowInput = false;

		this.form.reset();
	};

	toggleBioShowInput = (): void => {
		this.root.currentUser.informIfBlocked();

		this.bioShowInput = !this.bioShowInput;
	};

	hatchEgg = async (): Promise<void> => {
		const egg = await this.root.getEgg(this.eggId);

		egg && (await egg.hatchEgg());
	};
}
