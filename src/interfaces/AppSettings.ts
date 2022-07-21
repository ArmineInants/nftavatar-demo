export interface IAppSettings {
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
	maintenance: {
		enabled: boolean;
	};
	imageCdnUrl: string;
}
