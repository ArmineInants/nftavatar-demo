import { controller } from "controllers/RootController"
import { computed, makeAutoObservable } from "mobx"
import { AvatarModelExt } from './avatar.model.ext'
import { Resilient } from 'utils/resilient'

interface AvaState extends AvatarModelExt {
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
	fileName: '' // url to S3 ava image
}

/** Collection keys for be able to keep and restore mining progress in LS. See utils.resilient. */
enum IPC {
	MINT = 'MINT',
	GROWTH = 'GROWTH'
}

class AvatarModel {
	private _scope: AvaState

	private _throttle: ReturnType<typeof setInterval>
	
	private _resilient = new Resilient()

	public get id(): number {
		return this._scope.id
	}

	public get mintedAt(): number {
		return this._scope.mintedAt
	}

	public get grownAt(): number {
		return this._scope.grownAt
	}

	public get imageUrl(): string {
		return this._scope.fileName
	}

	/** @get Is the blockchain operation (claim, growUp) in progress or server has not update DB yet. */
	public get mining(): boolean {
		return this._resilient.col(IPC.MINT).has(this.id) || this._resilient.col(IPC.GROWTH).has(this.id)
	}

	/** @get Current ava may growUp if it is minted and the growUp the date of growUp passed */
	public get canGrowUp() {
		return !!this.mintedAt && !this.grownAt && new Date().valueOf() >= new Date(controller.home.publicSaleController.publicsale.growUpTime + this.mintedAt).valueOf() // условие - яйцо сминчено, не взрослело и функция взросления в системе открыта
	}

	/** @get Current ava may be claimed (minted) if public sale is active */
	public get canClaim() {
		return this.isReserved && !controller.home.isPublicsaleDateNotExpired
	}

	/** @get The sign is the current ava is Reserved and has not been claimed (minted) */
	public get isReserved() {
		return !!this.id
	}

	/**
	 * @constructor AvatarModel
	 * @private
	 * @param object {AvaState} avatar info plain API object
	 */
	private constructor(object: AvaState) {
		this._scope = object
		makeAutoObservable(this, {
			mining: computed,
		})
	}

	private _removeThrottle(key: IPC): void {
		clearInterval(this._throttle)
		this._resilient.col(key).delete(this.id)
	}

	private _setThrottle() {
		if(this._throttle) return

		this._throttle = setInterval(async () => {
			await controller.currentUser.forceUpdateAvaInfo([this.id])

			if (!!this.mintedAt && this._resilient.col(IPC.MINT).has(this.id))
				this._removeThrottle(IPC.MINT)

			if(!!this.grownAt && this._resilient.col(IPC.GROWTH).has(this.id))
				this._removeThrottle(IPC.GROWTH)
			// todo брать из settings
		}, 20000)
	}

	private async _updateInfo(key: IPC) {
		this._resilient.col(key).set(this.id)
		this._setThrottle()
	}

	/**
	 * Return instance of AvatarModel
	 * @param avaObject {AvaState} raw API avatar info object
	 */
	public static create(avaObject: AvaState) {
		return new AvatarModel(avaObject)
	}

	/** Provide default state object for avatar model. It is used for initiate AvatarModel with default state. */
	public static defState: AvaState = defaultState

	/**
	 * Call claim operation for current avatar.
	 * You can use #this.mining property to manage progress status.
	 * Progress status automatically restores from localStorage after reloading browser page
	 */
	public async claim() {
		if (this.canClaim) return
		await controller.home.publicSaleController.claim(1)
		this._updateInfo(IPC.MINT).then()
	}

	/**
	 * Call growUp operation for current avatar.
	 * You can use #this.mining property to manage progress status.
	 * Progress status automatically restores from localStorage after reloading browser page
	 */
	public async growUp() {
		await controller.home.publicSaleController.growUp(this.id)
		this._updateInfo(IPC.GROWTH).then()
	}
}

export {
	AvatarModel
}