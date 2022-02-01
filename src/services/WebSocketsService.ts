import { WSMsgTypes } from 'enum/websockets';
import { PLACEHOLDER_JWT } from 'constants/constants';
import { IWSHeartbeatMsgProps, IWSSendDataShape } from 'interfaces/WS';
import { WebSocketConnection } from 'controllers/util/WebSocketsController';

/**
 * Сервис для хранение утилит по работе с веб-сокет соединениями приложения
 */
export class WebSocketsService {
	static JSONParse(data: any): any {
		try {
			const result = JSON.parse(data);
			return result;
		} catch (error) {
			console.error(error);
			return null;
		}
	}
	static isWSMsgTypeBattleCall(event: MessageEvent): boolean {
		const data = this.JSONParse(event.data);
		if (data === null) return false;

		return data?.type === WSMsgTypes.BattleCall;
	}
	static isWSMsgTypeBattleAccept(event: MessageEvent): boolean {
		const data = this.JSONParse(event.data);
		if (data === null) return false;

		return data?.type === WSMsgTypes.BattleAccept;
	}
	static isWSMsgTypeBattleInvite(event: MessageEvent): boolean {
		const data = this.JSONParse(event.data);
		if (data === null) return false;

		return data?.type === WSMsgTypes.BattleInvite;
	}
	static isWSMsgTypeBattlePaid(event: MessageEvent): boolean {
		const data = this.JSONParse(event.data);
		if (data === null) return false;

		return data?.type === WSMsgTypes.BattlePaid;
	}
	static isWSMsgTypeBattleError(event: MessageEvent): boolean {
		const data = this.JSONParse(event.data);
		if (data === null) return false;

		return data?.type === WSMsgTypes.BattleError;
	}
	static isWSMsgTypeCurrentFights(event: MessageEvent): boolean {
		const data = this.JSONParse(event.data);
		if (data === null) return false;

		return data?.type === WSMsgTypes.CurrentFights;
	}

	/**
	 * Конструктор сообщений типа "ping"
	 * @param pingMessage - сообщение для проверки статуса соединения ws
	 */
	static makePing(pingMessage: IWSHeartbeatMsgProps['clientPing']): IWSSendDataShape {
		return {
			type: WSMsgTypes.Heartbeat,
			token: PLACEHOLDER_JWT,
			value: pingMessage,
		};
	}

	/**
	 * Перехватчик сообщений, отвечает на все сообщения "ping", за исключением сообщений "pong"
	 * @param event - ws сообщение
	 * @param connection - текущее ws соединение
	 * @param pingMsg - сообщение для проверки статуса соединения ws
	 */
	static pingInterceptor(
		event: MessageEvent,
		connection: WebSocketConnection,
		pingMsg: IWSHeartbeatMsgProps['clientPing']
	): void {
		if (JSON.parse(event.data)?.type === WSMsgTypes.Heartbeat) return;

		connection.send(WebSocketsService.makePing(pingMsg));
	}
}
