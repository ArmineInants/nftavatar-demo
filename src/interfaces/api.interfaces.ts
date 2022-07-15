export namespace API {
	interface AxiosResponse<T> {
		data: {
			result: T;
		}
	}

	// https://swagger.dev-1.nftbaby.dev/#/Avatar/Avatar_GetAvatars
	export namespace AvatarInfo {
		export interface Result {
			id: number, // number of token in BlockChain (polygon ID)
			mintedAt: number, // timestamp the Ava was minted
			grownAt: number, // timestamp the Ava was Grow Up
			json: any, // something not discovered
			ipfsJsonUrl: string, // url to IPFS ava image
			fileName: string // url to S3 ava image
		}

		export interface Response extends AxiosResponse<Result[]> {}
	}
}