import { makeAutoObservable } from 'mobx';

export interface ITimerControllerProps {
	intervalMs: number;
	startCount: number;
	onExpire?: () => void;
}

export class TimerController {
	currentTick: number;
	isExpired = false;
	isActive = false;
	intervalMs: number;
	interval: ReturnType<typeof setInterval> | null = null;

	onExpire?: ITimerControllerProps['onExpire'];

	constructor({ startCount, intervalMs, onExpire }: ITimerControllerProps) {
		this.intervalMs = intervalMs;
		this.currentTick = startCount;
		this.onExpire = onExpire;

		makeAutoObservable(this);
	}

	start = (): void => {
		this.isActive = true;
		this.interval = setInterval(() => {
			if (this.currentTick >= 1000) {
				this.currentTick -= 1000;
				return;
			}

			this.isActive = false;
			this.isExpired = true;
			this.onExpire?.();
			this.stop();
		}, this.intervalMs);
	};

	stop = (): void => {
		this.isActive = false;
		this.interval && clearInterval(this.interval);
	};
}
