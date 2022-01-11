import { EEntityType } from 'enum/entity';
import { ETransactionType } from 'enum/TransactionType';

export interface ITransaction {
	txHash: string;
	type?: ETransactionType;
	params: (ITransactionParam | ITransactionCountParam)[];
	date: number;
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
