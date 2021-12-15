export interface IMessage {
	id?: number;
	text: string;
	author: {
		walletId: string;
		nickname: string;
		avatar: string | null;
	};
	date: Date;
}

export interface ICredentialsQBInit {
	appId: string;
	authKey: string;
	authSecret: string;
	accountKey: string;
	config: any;
	guest: {
		login: string;
		password: string;
	};
}
