import { IDragonOwner } from 'interfaces/Dragon';
import { EDragonStatus } from 'enum/DragonStatus';

export enum EEggType {
	Rare = 'Rare',
	Legendary = 'Legendary',
	Epic = 'Epic',
	Random = 'Random',
}

export interface IEgg {
	id: string;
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
}
