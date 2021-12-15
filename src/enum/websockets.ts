export enum WSConnectRoutes {
	Messenger = 'messenger',
	Interval = 'interval',
	BattleInvite = 'battle_invite',
}

export enum WSMsgTypes {
	Message = 'message',
	CurrentFights = 'currentFights',
	BattleCall = 'battleCall',
	BattleInvite = 'battleInvite',
	BattleAccept = 'battleAccept',
	BattlePaid = 'battlePaid',
	BattleError = 'battleError',
	Connect = 'connect',
	Heartbeat = 'heartbeat',
	Error = 'error',
}
