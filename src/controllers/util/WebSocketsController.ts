import WebsocketHeartbeatJs from 'websocket-heartbeat-js';
import { RootController } from 'controllers/RootController';
import { v4 as uuidv4 } from 'uuid';
import { WSConnectRoutes } from 'enum/websockets';
import { WebSocketsService } from 'services/WebSocketsService';
import {
	IWSHandlersProps,
	IWSHeartbeatMsgProps,
	IWSSendDataShape,
	WSHandlerTypes,
} from 'interfaces/WS';
import { getApiHost } from 'utils/url';

/**
 * Сущность для управления конкретным WS подключением
 */
export class WebSocketConnection {
	id: string;
	baseURL = getApiHost('wss') + '/api-service/v1/ws/';
	connectionRoute: WSConnectRoutes;
	currentConnection: WebsocketHeartbeatJs;
	handlers: IWSHandlersProps;
	pongTimeout = 60_000;
	pingInterval = 10_000;
	reconnectLimit = 4;
	heartbeatMsg: IWSHeartbeatMsgProps = {
		serverPong: 'pong',
		clientPing: 'ping',
	};

	constructor(route: WSConnectRoutes, handlers?: IWSHandlersProps) {
		this.connectionRoute = route;
		this.id = uuidv4();

		this.currentConnection = new WebsocketHeartbeatJs({
			url: this.getWsConntectRoute(this.connectionRoute),
			pingMsg: JSON.stringify(WebSocketsService.makePing(this.heartbeatMsg.clientPing)),
			pingTimeout: this.pingInterval,
			pongTimeout: this.pongTimeout,
			repeatLimit: this.reconnectLimit,
		});

		this.handlers = handlers || {};

		this.onOpen = this.onOpen.bind(this);
		this.onClose = this.onClose.bind(this);
		this.onMessage = this.onMessage.bind(this);
		this.onError = this.onError.bind(this);
		this.onReconnect = this.onReconnect.bind(this);

		this.currentConnection.onopen = this.onOpen;
		this.currentConnection.onclose = this.onClose;
		this.currentConnection.onmessage = this.onMessage;
		this.currentConnection.onerror = this.onError;
		this.currentConnection.onreconnect = this.onReconnect;
	}

	getWsConntectRoute(routeName: WSConnectRoutes): string {
		return this.baseURL + routeName;
	}

	onOpen(): void {
		console.info('WS connection opened');

		this.handlers?.onopen?.forEach?.((handler) => handler());
	}

	onMessage(event: MessageEvent): void {
		WebSocketsService.pingInterceptor(event, this, this.heartbeatMsg.clientPing);

		return this.handlers?.onmessage?.forEach?.((handler) => handler(event));
	}

	onClose(): void {
		console.info('WS connection closed');

		return this.handlers?.onclose?.forEach?.((handler) => handler());
	}

	onError(): void {
		// console.error('WS error appear');

		this.handlers?.onerror?.forEach?.((handler) => handler());
	}

	onReconnect(): void {
		console.info('WS reconnected');

		this.handlers?.onreconnect?.forEach?.((handler) => handler());
	}

	send(data: IWSSendDataShape): void {
		this.currentConnection.send(JSON.stringify(data));
	}

	close(): void {
		this.currentConnection.close();
	}

	addHandler = (
		handler: (...args: any) => void,
		type: WSHandlerTypes
	): ((...args: any) => void) => {
		if (Array.isArray(this.handlers[type])) {
			handler && this.handlers[type]?.push(handler);

			return handler;
		}

		this.handlers[type] = [handler];

		return handler;
	};

	removeHandler = (handler: (...args: any) => void, type: WSHandlerTypes): void => {
		if (!this.handlers[type]) return;

		this.handlers[type] = this.handlers[type]?.filter((fn) => fn !== handler) as [];
	};
}

/**
 * Контроллер для управления всеми активными WS подключениями
 */
export class WebSocketsController {
	activeConnections: WebSocketConnection[] = [];
	root: RootController;

	constructor(root: RootController) {
		this.root = root;
	}

	getById(id: string): WebSocketConnection | undefined {
		return this.activeConnections.find((connection) => connection.id === id);
	}

	createConnection(route: WSConnectRoutes, handlers?: IWSHandlersProps): WebSocketConnection {
		const connection = new WebSocketConnection(route, handlers);
		this.activeConnections.push(connection);

		return connection;
	}

	closeAll(): void {
		this.activeConnections.forEach((connection) => {
			connection.close();
		});
	}
}
