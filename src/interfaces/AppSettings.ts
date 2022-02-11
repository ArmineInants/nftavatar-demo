import { ICredentialsQBInit } from 'interfaces/Chat';

export interface IAppSettings {
	chat: ICredentialsQBInit;
	coinbase: {
		link: string;
	};
	metamask: {
		link: string;
	};
	network: {
		id: string;
	};
}
