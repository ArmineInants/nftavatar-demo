import { WSMsgTypes } from 'enum/websockets';
import WebsocketHeartbeatJs from 'websocket-heartbeat-js';

export interface IWSHeartbeatMsgProps {
	clientPing: 'ping';
	serverPong: 'pong';
}

type IWSSendDataProps = Parameters<WebSocket['send']>[0];

/**
 * Форма обмена сообщениями по WS соединению
 */
export interface IWSSendDataShape {
	type: WSMsgTypes;
	value?: IWSSendDataProps;
	token: string;
}

export type WSHandlerTypes = keyof Pick<
	WebsocketHeartbeatJs,
	'onopen' | 'onclose' | 'onerror' | 'onreconnect' | 'onmessage'
>;

export interface IWSHandlersProps {
	onmessage?: Array<WebsocketHeartbeatJs['onmessage']>;
	onopen?: Array<WebsocketHeartbeatJs['onopen']>;
	onclose?: Array<WebsocketHeartbeatJs['onclose']>;
	onerror?: Array<WebsocketHeartbeatJs['onerror']>;
	onreconnect?: Array<WebsocketHeartbeatJs['onreconnect']>;
}
