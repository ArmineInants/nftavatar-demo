import { makeObservable, observable } from 'mobx';

export class TimerController {
	public date: {
		days: string;
		hours: string;
		minutes: string;
		seconds: string;
		isTimeOver: boolean;
	};
	private timestamp: number;
	private interval: NodeJS.Timeout | null;

	constructor() {
		this.date = {
			days: '00',
			hours: '00',
			minutes: '00',
			seconds: '00',
			isTimeOver: false,
		};
		this.timestamp = 0;
		this.interval = null;

		makeObservable(this, {
			date: observable,
		});
	}

	public init = (timestamp: number): void => {
		if (timestamp < 0 || this.timestamp !== null) return;

		this.timestamp = timestamp;
		this.interval = setInterval(() => this.setNewTime(), 1000);
	};

	public clear = (): void => {
		if (this.interval === null) return;
		clearInterval(this.interval);
	};

	private setNewTime = (): void => {
		if (this.timestamp <= +new Date()) {
			this.date = {
				days: '00',
				hours: '00',
				minutes: '00',
				seconds: '00',
				isTimeOver: true,
			};
			return;
		}

		if (this.timestamp) {
			const currentTime = new Date().getTime();

			const distanceToDate = this.timestamp - currentTime;

			const days = Math.floor(distanceToDate / (1000 * 60 * 60 * 24));
			const hours = Math.floor((distanceToDate % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
			const minutes = Math.floor((distanceToDate % (1000 * 60 * 60)) / (1000 * 60));
			const seconds = Math.floor((distanceToDate % (1000 * 60)) / 1000);

			this.date = {
				days: days.toString().padStart(2, '0'),
				hours: hours.toString().padStart(2, '0'),
				minutes: minutes.toString().padStart(2, '0'),
				seconds: seconds.toString().padStart(2, '0'),
				isTimeOver: false,
			};
		}
	};
}
