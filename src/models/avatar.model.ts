interface AvaState {
	id: number, // number of token in BlockChain (polygon ID)
	mintedAt: number, // timestamp the Ava was minted
	grownAt: number, // timestamp the Ava was Grow Up
	json: any, // something not discovered
	ipfsJsonUrl: string, // url to IPFS ava image
	fileName: string // url to S3 ava image
}

const defaultState = {
	id: 0,
	mintedAt: 0, // timestamp the Ava was minted
	grownAt: 0, // timestamp the Ava was Grow Up
	json: '', // something not discovered
	ipfsJsonUrl: '', // url to IPFS ava image
	fileName: '/img' // url to S3 ava image
}

class AvatarModel {
	private _scope: AvaState
	private _growUpInProgress = false
	private _claimInProgress = false

	public get id() {
		return this._scope.id
	}
	public get mintedAt() {
		return this._scope.mintedAt
	}
	public get grownAt() {
		return this._scope.grownAt
	}
	public get imageUrl() {
		return this._scope.fileName
	}
	public get growUpInProgress() {
		return this._growUpInProgress
	}
	public get claimInProgress() {
		return this._claimInProgress
	}
	public get canGrowUp() {
		return false
	}
	public get canClaim() {
		return false
	}
	public static create(avaObject: AvaState) {
		return new AvatarModel(avaObject)
	}
	public static defState: AvaState = defaultState

	private constructor(object: AvaState) {
		this._scope = object
	}

	public async updateInfo() {
		alert('stub method updateInfo')
	}

	public async claim() {
		alert('stub method claim')
	}

	public async growUp() {
		alert('stub method growUp')
	}
}

export {
	AvatarModel
}