import { REVEAL_DATE } from "constants/constants"
import { controller } from "controllers/RootController"
import { computed, makeAutoObservable } from "mobx"
import { handleWeb3Error } from "utils/handleWeb3Error"
import { Resilient } from 'utils/resilient'


enum IMG_SIZE {
    med = 'med',
    small = 'small',
    large = 'large',
    orig = 'orig',
}

interface AvaStateI {
	id: number, // number of token in BlockChain (polygon ID)
	mintedAt: string, // timestamp the Ava was minted
	grownAt: string, // timestamp the Ava was Grow Up
	json: any, // something not discovered
	ipfsJsonUrl: string, // url to IPFS ava image
	fileName: string // url to S3 ava image
}

const defaultState = {
	id: 0,
	mintedAt: "0", // timestamp the Ava was minted
	grownAt: "0", // timestamp the Ava was Grow Up
	json: '', // something not discovered
	ipfsJsonUrl: '', // url to IPFS ava image
	fileName: '' // url to S3 ava image
}

/** Collection keys for be able to keep and restore mining progress in LS. See utils.resilient. */
enum IPC {
	MINT = 'MINT',
	GROWTH = 'GROWTH'
}

class AvatarModel {
	private _scope: AvaStateI

	private _throttle: ReturnType<typeof setInterval>

	private _resilient = new Resilient()

	private _loading = false;

	/** @get Ava ID in blockchain */
	public get id(): number {
		return this._scope.id
	}

	/** @get Date then ava may be minted {timestamp} */
	public get mintedAt(): number {
		return Number(this._scope.mintedAt)
	}

	/** @get Date then ava may be growUp {timestamp} */
	public get grownAt(): number {
		return Number(this._scope.grownAt)
	}

	/** @get Is the blockchain operation (claim, growUp) in the progress or the server has not updates DB yet. */
	public get mining(): boolean {
		// return this._resilient.col(IPC.MINT).has(this.id) || this._resilient.col(IPC.GROWTH).has(this.id)
		return this._loading;
	}

	/** @get Current ava may growUp if it is minted and the growUp the date of growUp passed */
	public get canGrowUp() {
		return !!this.mintedAt && !this.grownAt && new Date().getTime() > this.growUpDate // условие - яйцо сминчено, не взрослело и функция взросления в системе открыта
	}

	/** @get Return growUp Date {Timestamp} */
	public get growUpDate(): number {
		// todo убрать тестовые пропсы
		return !!this.isMinted ? (controller.testGrowUpDate || (Number(controller.home.publicSaleController.publicsale.growUpTime) + REVEAL_DATE) * 1000) : 0
	}

	/** @get Current ava may be claimed (minted) if public sale is active */
	public get canClaim(): boolean {
		return this.isReserved && !controller.home.isPublicsaleDateNotExpired
	}

	/** @get The sign is the current ava is Reserved and has not been claimed (minted) */
	public get isReserved() {
		return this.id === 0
	}

	public get isMinted(): boolean {
		return !!this.mintedAt && !controller.home.isPublicsaleDateNotExpired
	}

	public get isGrown(): boolean {
		return !!this.grownAt
	}

	public get isGrowTimerShown(): boolean {
		return this.isMinted && !this.isGrown && !this.canGrowUp && !controller.home.isPublicsaleDateNotExpired;
	}

	/**
	 * @constructor AvatarModel
	 * @private
	 * @param object {AvaStateI} avatar info plain API object
	 */
	private constructor(object: AvaStateI) {
		this._scope = object
		makeAutoObservable(this, {
			mining: computed,
		})
	}

	private _removeThrottle(key: IPC): void {
		clearInterval(this._throttle)
		this._resilient.col(key).delete(this.id)
	}

	// private _setThrottle() {
	// 	if(this._throttle) return

	// 	this._throttle = setInterval(async () => {
	// 		await controller.currentUser.forceUpdateAvaInfo([this.id])

	// 		if (!!this.mintedAt && this._resilient.col(IPC.MINT).has(this.id))
	// 			this._removeThrottle(IPC.MINT)

	// 		if(!!this.grownAt && this._resilient.col(IPC.GROWTH).has(this.id))
	// 			this._removeThrottle(IPC.GROWTH)
	// 		// todo брать из settings & 20000 как дефолт
	// 	}, 20000)
	// }

	// private async _updateInfo(key: IPC) {
	// 	this._resilient.col(key).set(this.id)
	// 	this._setThrottle()
	// }

	/**
	 * Return instance of AvatarModel
	 * @param avaObject {AvaStateI} raw API avatar info object
	 */
	public static create(avaObject: AvaStateI) {
		return new AvatarModel(avaObject)
	}

	/** Provide default state object for avatar model. It is used for initiate AvatarModel with default state. */
	public static defState: AvaStateI = defaultState

	public static IMG_SIZE = IMG_SIZE

	/**
	 * Return full image path (url) for specified image size
	 * @param size {IMG_SIZE} image size
	 */
	public getImgUrl(size: IMG_SIZE): string | null {
		return this._scope.fileName && this.isMinted && controller.appSettings?.imageCdnUrl ? `${controller.appSettings.imageCdnUrl}/${IMG_SIZE[size]}/${this._scope.fileName}` : null
	}
	/**
	 * Call claim operation for current avatar.
	 * You can use #this.mining property to manage progress status.
	 * Progress status automatically restores from localStorage after reloading browser page
	 */
	public async claim() {
		this._loading = true;
		try {
			await controller.home.publicSaleController.claim(1)
			// this._updateInfo(IPC.MINT).then()
			this._loading = false;
		} catch(e) {
			// this._removeThrottle(IPC.MINT)
			this._loading = false;
			handleWeb3Error(e);
		}
	}

	/**
	 * Call growUp operation for current avatar.
	 * You can use #this.mining property to manage progress status.
	 * Progress status automatically restores from localStorage after reloading browser page
	 */
	public async growUp() {
		this._loading = true;
		try {
			await controller.home.publicSaleController.growUp(this.id)
			this._loading = false;
			// this._updateInfo(IPC.GROWTH).then()
		} catch(e) {
			// this._removeThrottle(IPC.MINT)
			this._loading = false;
			handleWeb3Error(e);
		}
	}

	/**
	 * Update avatar _state params
	 * @param params
	 */
	public updateState(params): void {
		this._scope = Object.assign(this._scope, params)
	}

	public async update(): Promise<void> {
		await controller.currentUser.forceUpdateAvaInfo([this.id])
	}
}

export {
	AvatarModel
}