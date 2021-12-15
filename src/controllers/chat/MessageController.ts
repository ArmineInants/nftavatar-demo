import { IMessage } from 'interfaces/Chat';
import { makeAutoObservable } from 'mobx';

export class MessageController implements IMessage {
	id?: number;
	text: string;
	author: {
		walletId: string;
		nickname: string;
		avatar: string | null;
	};
	date: Date;

	constructor(message: IMessage) {
		this.id = message.id;
		this.text = message.text;
		this.author = message.author;
		this.date = message.date;

		makeAutoObservable(this);
	}
}
