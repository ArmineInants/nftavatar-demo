import { RootController } from 'controllers/RootController';
import { makeAutoObservable } from 'mobx';
import { MessageController } from 'controllers/chat/MessageController';
import { IMessage } from 'interfaces/Chat';
import { MessageFieldController } from 'controllers/chat/MessageFieldController';
import { EChatConnectionStatus } from 'enum/chat';
import { chat } from 'chat';

export class ChatController {
	root: RootController;

	userСredentials: {
		chatLogin: string;
		chatPassword: string;
		userId: number | null;
	} | null = null;
	dialogId: string | null = null;

	newMessagesCount: number;
	scrollBottomOffset: number;
	isVisibleScrollButton: boolean;

	messages: MessageController[] = [];
	messageField: MessageFieldController;

	chatConnectionStatus: EChatConnectionStatus = EChatConnectionStatus.IDLE;
	maxCountOfMessagesInStore: number;

	constructor(root: RootController) {
		this.root = root;
		this.messageField = new MessageFieldController(this.root);
		this.newMessagesCount = 0;
		this.scrollBottomOffset = 0;
		this.isVisibleScrollButton = false;
		this.maxCountOfMessagesInStore = 300;

		makeAutoObservable(this);
	}

	initConnection = async (chatLogin: string, chatPassword: string): Promise<void> => {
		// TODO - раскомменть код нужен будет чат
		this.chatConnectionStatus = EChatConnectionStatus.ERROR;
		// if (chat.isUserLoggined) return;

		// this.chatConnectionStatus = EChatConnectionStatus.PENDING;

		// await chat.initQB();

		// this.userСredentials = {
		// 	chatLogin: chatLogin,
		// 	chatPassword: chatPassword,
		// 	userId: null,
		// };

		// try {
		// 	if (!chat.isSessionCreated) await chat.createSession();

		// 	const user = await chat.signIn(
		// 		this.userСredentials.chatLogin,
		// 		this.userСredentials.chatPassword
		// 	);

		// 	this.userСredentials.userId = user.id;
		// 	if (this.userСredentials.userId === null) throw new Error('userId is null');

		// 	// Иногда промис может остаться в ожидании на бесконечное время т.к. коллбек передаваемый в метод либы не вызывается
		// 	await chat.connect(this.userСredentials.userId, this.userСredentials.chatPassword);

		// 	chat.setMessageListener(this.getMessage);
		// 	const dialogs = await chat.getDialogs();

		// 	const publicDialog = dialogs.items.find((dialog: any) => dialog.type === 1);
		// 	if (!publicDialog) throw new Error('public dialog is not found');

		// 	const dialog = await chat.joinToDialog(publicDialog.xmpp_room_jid);
		// 	this.dialogId = dialog.dialogId;
		// 	this.chatConnectionStatus = EChatConnectionStatus.CONNECTED;
		// } catch (e) {
		// 	console.error(e);
		// 	this.chatConnectionStatus = EChatConnectionStatus.ERROR;
		// 	return;
		// }
	};

	initConnectionLikeGuest = async (): Promise<void> => {
		this.initConnection(
			this.root.appSettings?.chat.guest.login || '',
			this.root.appSettings?.chat.guest.password || ''
		);
	};

	getMessage = (newMessage: IMessage): void => {
		if (
			this.root.currentUser.walletId !== newMessage.author.walletId &&
			this.newMessagesCount <= this.maxCountOfMessagesInStore
		) {
			this.newMessagesCount++;
		}
		this.popOldMessageIfNeed();
		const newMessageController = new MessageController(newMessage);
		newMessageController.text = newMessageController.text
			.slice(0, this.messageField.maxTextValueLength)
			.trim();
		this.messages.unshift(newMessageController);
	};

	setScrollBottomOffset = (offset: number): void => {
		this.scrollBottomOffset = offset;
	};

	setIsVisibleScrollButton = (value: boolean): void => {
		this.isVisibleScrollButton = value;
	};

	resetNewMessagesCount = (): void => {
		this.newMessagesCount = 0;
	};

	logoutUser = async (): Promise<void> => {
		this.chatConnectionStatus = EChatConnectionStatus.PENDING;
		try {
			await chat.logoutUser();
		} catch (error) {
			console.error(error);
			this.chatConnectionStatus = EChatConnectionStatus.ERROR;
			return;
		}
		this.chatConnectionStatus = EChatConnectionStatus.IDLE;
	};

	logoutAndAuthAsGuest = async (): Promise<void> => {
		await this.logoutUser();
		if (this.chatConnectionStatus === EChatConnectionStatus.IDLE)
			this.initConnectionLikeGuest();
	};

	logoutAndAuth = async (chatLogin: string, chatPassword: string): Promise<void> => {
		await this.logoutUser();
		/*if (this.chatConnectionStatus === EChatConnectionStatus.IDLE)
			this.root.chat.initConnection(chatLogin, chatPassword);*/
	};

	popOldMessageIfNeed = () => {
		if (this.messages.length >= this.maxCountOfMessagesInStore) {
			this.messages.pop();
		}
	};

	get getCountOfMessages(): string {
		if (this.newMessagesCount === 0) return '';
		return this.newMessagesCount >= this.maxCountOfMessagesInStore
			? this.maxCountOfMessagesInStore + '+'
			: '+' + this.newMessagesCount;
	}
}
