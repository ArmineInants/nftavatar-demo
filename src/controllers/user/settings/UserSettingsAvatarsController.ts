import { makeAutoObservable } from 'mobx';
import { RootController } from 'controllers/RootController';

export class UserSettingsAvatarsController {
	root: RootController;

	selectedAvatar: number | undefined;

	isOpenedAvatarsModal = false;

	constructor(root: RootController) {
		this.root = root;

		makeAutoObservable(this);
	}

	chooseAvatar = (): void => {
		if (this.selectedAvatar === undefined) {
			return;
		}

		this.root.settings.form.changeAvatarId(this.selectedAvatar);
		this.closeAvatarsModal();
	};

	setSelectedAvatar = (selectedAvatar: number): void => {
		this.selectedAvatar = selectedAvatar;
	};

	openAvatarsModal = (): void => {
		this.isOpenedAvatarsModal = true;
	};

	closeAvatarsModal = (): void => {
		this.isOpenedAvatarsModal = false;
		this.selectedAvatar = undefined;
	};
}
