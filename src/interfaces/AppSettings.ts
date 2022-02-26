import { ICredentialsQBInit } from 'interfaces/Chat';

export interface IAppSettings {
	chat: ICredentialsQBInit;
	infura: {
		projectId: string;
	};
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
