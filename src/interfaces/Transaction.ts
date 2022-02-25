import { EEntityType } from 'enum/entity';
import { ETransactionType } from 'enum/TransactionType';

export type ITransactionObject =
	| 'AccessControlManager.RoleAdminChanged'
	| 'AccessControlManager.RoleGranted'
	| 'AvatarMarket.AvatarBought'
	| 'AvatarMarket.AvatarClaimed'
	| 'AvatarMarket.AvatarPresold'
	| 'AvatarMarket.PresaleAllowed'
	| 'AvatarMarket.PublicSaleStarted'
	| 'AvatarMarket.ValueChanged'
	| 'AvatarToken.AddressChanged'
	| 'AvatarToken.Approval'
	| 'AvatarToken.AvatarCreated'
	| 'AvatarToken.AvatarGrown'
	| 'AvatarToken.Revealed'
	| 'AvatarToken.StringValueChanged'
	| 'AvatarToken.Transfer'
	| 'AvatarToken.ValueChanged';

export interface ITransaction {
	isReservedForAnotherUser?: boolean;
	isReservedByAnotherUser?: boolean;
	tnxHash: string;
	tnxFee: string;
	type?: ETransactionType;
	blockNumber?: string;
	index: number;
	objectName: ITransactionObject;
	data: string;
	params?: (ITransactionParam | ITransactionCountParam)[];
	blockTimestamp: string;
}

export type ITransactionParam = {
	id: string;
	name: string;
	type: EEntityType;
	profession: string;
	avatar: string;
};

export type ITransactionCountParam = {
	count: number;
};
