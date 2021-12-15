import { makeObservable, observable } from 'mobx';

import { BaseModel } from 'models/BaseModel';
import { EEggType, IEgg } from 'interfaces/Egg';
import { apiController } from 'controllers/ApiController';
import { IDragonOwner } from 'interfaces/Dragon';
import { getEggImage } from 'utils/getDragonImage';
import { web3Controller } from 'controllers/Web3Controller';
import { EAsyncState } from 'enum/async';
import { handleWeb3Error } from 'utils/handleWeb3Error';
import { EDragonStatus } from 'enum/DragonStatus';

export class Egg extends BaseModel implements IEgg {
	biography: string;
	birthDate: number;
	dragonId?: number;
	owner?: IDragonOwner;
	price: string;
	status: EDragonStatus;
	isLocked: boolean;
	isHatched: boolean;
	type: EEggType;
	image: string;

	transactionState: EAsyncState = EAsyncState.IDLE;
	transactionResult: any = null;

	informIfLocked = (): boolean => {
		if (this.isLocked) {
			this.root.toast.makeToast('Dragon locked by transaction', 'error');

			return true;
		}

		return false;
	};

	constructor(dragonId: string) {
		super(dragonId);

		this.biography = '';
		this.type = EEggType.Random;
		this.status = EDragonStatus.None;
		this.birthDate = 0;
		this.dragonId = 0;
		this.owner = undefined;
		this.isLocked = false;
		this.isHatched = false;
		this.price = '';
		this.image = '';

		makeObservable(this, {
			biography: observable,
			birthDate: observable,
			dragonId: observable,
			owner: observable,
			price: observable,
			status: observable,
			isLocked: observable,
			isHatched: observable,
			type: observable,
			image: observable,
			transactionState: observable,
			transactionResult: observable,
		});
	}

	init = ({
		biography,
		birthDate,
		dragonId,
		owner,
		price,
		status,
		isLocked,
		isHatched,
		type,
	}: IEgg) => {
		this.dragonId = dragonId;
		this.owner = owner;
		this.biography = biography;
		this.birthDate = birthDate * 1000;
		this.status = status;
		this.type = type;
		this.price = price;
		this.isLocked = isLocked;
		this.isHatched = isHatched;
		this.image = getEggImage(this.id); //TODO: Поменять!
	};

	load = async (): Promise<boolean> => {
		try {
			const egg: any = await apiController.getEgg(this.id);

			if (!egg) {
				return false;
			}

			this.init(egg.data.result);
			return true;
		} catch (e) {
			return false;
		}
	};

	isUsersEgg = (): boolean => {
		const user = this.root.currentUser;

		return (
			user.walletId?.toUpperCase() === this.owner?.id?.toUpperCase() &&
			!user.isBlocked &&
			user.isRegistered()
		);
	};

	setBiography = async (bio: string): Promise<void> => {
		if (!this.id || !this.root.currentUser.walletId) return;

		const egg = await apiController.setEggBio(this.id, bio);

		if (!egg) return;

		this.init(egg.data.result);
	};

	hatchEgg = async (): Promise<void> => {
		const isLocked = this.informIfLocked();

		if (isLocked || this.isHatched) {
			return;
		}

		if (
			!this.id ||
			!this.root.currentUser.walletId ||
			(this.root.eggsBreakTime !== null && this.root.eggsBreakTime > new Date().valueOf())
		)
			return;

		try {
			this.transactionState = EAsyncState.PENDING;
			const transactionResult = await web3Controller.hatchEgg(this.id);
			this.transactionState = EAsyncState.SUCCESS;
			this.transactionResult = transactionResult;
		} catch (e) {
			this.transactionState = EAsyncState.ERROR;

			handleWeb3Error(e);
		}
	};
}
