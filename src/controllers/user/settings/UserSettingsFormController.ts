import { makeAutoObservable } from 'mobx';
import { /*emailRegexp,*/ userNameRegexp } from 'constants/validation';

interface IUserControllerSettings {
	nickname: string;
	// email: string;
	avatarId: number | null;
	walletId: string;
}

export class UserSettingsFormController {
	draftNickname = '';
	// draftEmail = '';
	draftAvatarId: number | null = null;
	draftWalletId = '';

	// private emailMaxLength = 150;
	private nicknameMaxLength = 30;
	private nicknameMinLength = 2;

	formValidationState = {
		nickname: true,
		// email: true,
	};

	constructor(settings?: IUserControllerSettings) {
		this.setDefaultForm(settings);

		makeAutoObservable(this);

		/*		reaction(
			() => this.draftEmail,
			() => (this.formValidationState.email = this.isEmailValid())
		);*/
	}

	get isValid(): boolean {
		return this.isNicknameValid() /*&& this.isEmailValid()*/;
	}

	/*	isEmailValid = (): boolean => {
		return (
			emailRegexp.test(String(this.draftEmail).toLowerCase()) &&
			this.draftEmail.length < this.emailMaxLength
		);
	};*/

	isNicknameValid = (): boolean => {
		return (
			userNameRegexp.test(this.draftNickname) &&
			this.draftNickname.length >= this.nicknameMinLength
		);
	};

	changeNickname = (newNickname: string): void => {
		if (!userNameRegexp.test(newNickname))
			this.draftNickname = newNickname.slice(0, newNickname.length - 1);
		else this.draftNickname = newNickname.slice(0, this.nicknameMaxLength);

		this.formValidationState.nickname = this.isNicknameValid();
	};

	/*	changeEmail = (newEmail: string): void => {
		this.draftEmail = newEmail;
	};*/

	changeAvatarId = (newAvatarId: number): void => {
		this.draftAvatarId = newAvatarId;
	};

	setDefaultForm = (settings?: IUserControllerSettings): void => {
		this.formValidationState = {
			nickname: true,
			// email: true,
		};

		if (settings) {
			this.draftNickname = settings.nickname;
			// this.draftEmail = settings.email;
			this.draftAvatarId = settings.avatarId;
			this.draftWalletId = settings.walletId;
		}
	};

	reset = (): void => {
		this.draftNickname = '';
		// this.draftEmail = '';
		this.draftWalletId = '';
		this.draftAvatarId = null;

		this.formValidationState = {
			nickname: true,
			// email: true,
		};
	};
}
