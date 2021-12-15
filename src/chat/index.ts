import { ICredentialsQBInit, IMessage } from 'interfaces/Chat';
import { controller } from 'controllers/RootController';

// eslint-disable-next-line
const QuickBlox = require('quickblox/quickblox.min').QuickBlox;

class Chat {
	public QB: any;
	public isInitQB: boolean;
	public isSessionCreated = false;
	public isUserLoggined = false;

	constructor() {
		this.QB = new QuickBlox();
		this.isInitQB = false;
	}

	public initQB = async (): Promise<boolean> => {
		if (this.isInitQB) return false;

		try {
			if (!controller.appSettings || !controller.appSettings.chat)
				throw new Error('appSettings.chat is undefined');

			const QBCredentials: ICredentialsQBInit = controller.appSettings.chat;
			this.QB.init(
				QBCredentials.appId,
				QBCredentials.authKey,
				QBCredentials.authSecret,
				QBCredentials.accountKey,
				{}
			);
		} catch (e) {
			console.error(e);
			return false;
		}
		this.isInitQB = true;
		return true;
	};

	// Сессия протухает через 2 часа
	public createSession = (): Promise<any> => {
		return new Promise((resolve, reject) => {
			this.QB.createSession((error: any, result: any) => {
				if (error) {
					reject(error);
					return;
				}
				this.isSessionCreated = true;
				resolve(result);
			});
		});
	};

	private loginUser = (login: string, password: string): Promise<any> => {
		return new Promise((resolve, reject) => {
			this.QB.login({ login: login, password: password }, (error: any, result: any) => {
				if (error) {
					reject(error);
					return;
				}
				this.isUserLoggined = true;
				resolve(result);
			});
		});
	};

	// private createUser = (login: string, password: string): Promise<any> => {
	// 	return new Promise((resolve, reject) => {
	// 		this.QB.users.create(
	// 			{ login: login, password: password },
	// 			(error: any, result: any) => {
	// 				if (error) {
	// 					reject(error);
	// 					return;
	// 				}
	// 				resolve(result);
	// 			}
	// 		);
	// 	});
	// };

	public signIn = async (login: string, password: string): Promise<any> => {
		if (this.isUserLoggined) await this.logoutUser();

		try {
			const result = await this.loginUser(login, password);
			return result;
		} catch (e) {
			// const user = await this.createUser(login, password);
			// await this.loginUser(login, password);
			// return user;
			return;
		}
	};

	public connect = (userId: number, password: string): Promise<any> => {
		return new Promise((resolve, reject) => {
			this.QB.chat.connect(
				{
					userId: userId,
					password: password,
				},

				// Этот коллбек иногда не вызывается вообще и промис висит в ожидании
				(error: any, result: any) => {
					if (error) {
						reject(error);
						return;
					}
					resolve(result);
				}
			);
		});
	};

	public setMessageListener = (onMessageListener: (msg: IMessage) => void): void => {
		this.QB.chat.onMessageListener = (userId: number, message: any) => {
			const parsedMessage = JSON.parse(message.body);
			onMessageListener({
				id: message.id,
				text: parsedMessage.text,
				author: {
					walletId: parsedMessage.author.walletId,
					nickname: parsedMessage.author.nickname,
					avatar: parsedMessage.author.avatar,
				},
				date: parsedMessage.date,
			});
		};
	};

	public getDialogs = (): Promise<any> => {
		return new Promise((resolve, reject) => {
			this.QB.chat.dialog.list(null, (error: any, dialogs: any) => {
				if (error) reject(error);
				resolve(dialogs);
			});
		});
	};

	public joinToDialog = (dialogJid: string): Promise<any> => {
		return new Promise((resolve, reject) => {
			this.QB.chat.muc.join(dialogJid, (error: any, result: any) => {
				if (error) reject(error);
				resolve(result);
			});
		});
	};

	public getJidByDialogId = (dialogId: string): string => {
		return this.QB.chat.helpers.getRoomJidFromDialogId(dialogId);
	};

	public sendMessage = (dialogJid: string, body: IMessage): string => {
		const messageId = this.QB.chat.send(dialogJid, {
			type: 'groupchat', // Есть вариант 'chat', но он не работает (хз почему, вроде должен)
			body: JSON.stringify(body),
			extension: {
				save_to_history: 1,
				// senderId: this.root.chat.userСredentials.userId,
				// send_to_chat: 1,
				// markable: 1,
			},
		});

		return messageId;
	};

	public logoutUser = (): Promise<void> => {
		return new Promise((resolve, reject) => {
			// Если юзер не залогинен, то считаем что метод logoutUser сделал разлогин
			if (!this.isUserLoggined) {
				resolve();
				return;
			}

			this.QB.logout((error: any) => {
				if (error) {
					reject(error);
					return;
				}
				this.isUserLoggined = false;
				this.isSessionCreated = false;
				resolve();
			});
		});
	};
}

export const chat = new Chat();
