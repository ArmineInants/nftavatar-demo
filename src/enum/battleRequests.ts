export enum EBattleRequestStatus {
	Active = 'active',
	Expired = 'expired',
}

export enum EFightPreparingState {
	Completed = 'completed',
	PendingPayment = 'pendingPayment',
	PendingAccept = 'pendingAccept',
	Purchase = 'purchase',
	Initial = 'initial',
	Error = 'error',
}
