import { controller } from "controllers/RootController"
import { computed, makeAutoObservable, observable } from "mobx"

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

	public get chainOperationInProgress() {
		return this.mintInProgress || this.growUpInProgress;
	}

	public get mintInProgress() {
		return this._claimInProgress || window.localStorage.getItem(`avatar-${this.id}`) === 'mintInProgress';
	}

	public get growUpInProgress() {
		return this._growUpInProgress || window.localStorage.getItem(`avatar-${this.id}`) === 'growUpInProgress';
	}

	public get canGrowUp() {
		return !!this.mintedAt && !this.grownAt && new Date().valueOf() >= new Date(controller.home.publicSaleController.publicsale.growUpTime + this.mintedAt).valueOf() // условие - яйцо сминчено, не взрослело и функция взросления в системе открыта
	}

	public get canClaim() {
		return this.isReserved && !controller.home.isPublicsaleDateNotExpired;
	}

	public get isReserved() {
		return !!this.id
	}

	public static create(avaObject: AvaState) {
		return new AvatarModel(avaObject)
	}
	public static defState: AvaState = defaultState

	private constructor(object: AvaState) {
		this._scope = object
		makeAutoObservable(this, {
			chainOperationInProgress: computed,
		});
	}

	public async updateInfo() {
		alert('stub method updateInfo')
	}

	public async claim() {
		this._claimInProgress = true;
		window.localStorage.setItem(`avatar-${this.id}`, 'mintInProgress');
		controller.home.publicSaleController.claim(1);
		this.updateStatus();
	}

	public async growUp() {
		this._growUpInProgress = true;
		window.localStorage.setItem(`avatar-${this.id}`, 'growUpInProgress');
		controller.home.publicSaleController.growUp(this.id);
		this.updateStatus();
	}

	public updateStatus() {
		const mintInProgress = window.localStorage.getItem(`avatar-${this.id}`) === 'mintInProgress';
		const growUpInProgress = window.localStorage.getItem(`avatar-${this.id}`) === 'growUpInProgress';
		const chainOperationInProgress = mintInProgress || growUpInProgress;
		const checkAvatarInfoInterval = chainOperationInProgress && setInterval(() => {
			controller.currentUser.forceUpdateAvaInfo();
		}, 20000);
		if (mintInProgress && this.mintedAt && checkAvatarInfoInterval) {
			clearInterval(checkAvatarInfoInterval);
			window.localStorage.removeItem(`avatar-${this.id}`)
			this._claimInProgress = false;
		}
		if (growUpInProgress && this.grownAt && checkAvatarInfoInterval) {
			clearInterval(checkAvatarInfoInterval);
			window.localStorage.removeItem(`avatar-${this.id}`)
			this._growUpInProgress = false;
		}
	}
}

export {
	AvatarModel
}