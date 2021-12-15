import { RootController } from 'controllers/RootController';
import { makeAutoObservable } from 'mobx';
// import { chat } from 'chat';
// import { getAvatarIconImageUrl } from 'utils/url';
import { langService } from 'services/LangService';

export class MessageFieldController {
	root: RootController;

	textFieldValue: string;
	minTextValueLength: number;
	maxTextValueLength: number;

	constructor(root: RootController) {
		this.root = root;
		this.textFieldValue = '';
		this.minTextValueLength = 1;
		this.maxTextValueLength = 100;

		makeAutoObservable(this);
	}

	setTextFieldValue = (value: string): void => {
		if (value.length > this.maxTextValueLength)
			this.textFieldValue = value.slice(0, this.maxTextValueLength);
		else this.textFieldValue = value;
	};

	sendMessage = async (): Promise<void> => {
		return;
		/*if (!this.validateMessageSend()) return;

		try {
			if (this.root.chat.dialogId === null) throw new Error('dialogId is null');
			if (this.root.currentUser.nickname === null) throw new Error('Nickname is null');
			if (this.root.currentUser.walletId === null) throw new Error('walletId is null');

			const dialogJid = chat.getJidByDialogId(this.root.chat.dialogId);
			// Отправка сообщения самому себе: this.root.chat.params.userId
			const messageId = chat.sendMessage(dialogJid, {
				text: this.textFieldValue,
				author: {
					walletId: this.root.currentUser.walletId,
					nickname: this.root.currentUser.nickname,
					avatar: getAvatarIconImageUrl(this.root.currentUser.avatarId),
				},
				date: new Date(),
			});

			if (!messageId) throw new Error('Send message error');
			this.root.chat.popOldMessageIfNeed();
		} catch (e) {
			this.root.toast.makeToast(
				langService.getTranslationByPath('errors', 'chat', 'messageSentError'),
				'error'
			);
		}
		this.textFieldValue = '';*/
	};

	validateMessageSend = (): boolean => {
		if (this.root.currentUser.isBlocked) {
			this.root.toast.makeToast(
				langService.getTranslationByPath('errors', 'chat', 'messageSentErrorUserBlocked'),
				'error'
			);
			return false;
		}
		if (!this.root.currentUser.isRegistered()) {
			this.root.toast.makeToast(
				langService.getTranslationByPath('errors', 'chat', 'registrationNeeded'),
				'error'
			);
			this.root.gameStartHandler().then();
			return false;
		}
		if (this.textFieldValue.length < this.minTextValueLength) return false;

		return true;
	};
}
