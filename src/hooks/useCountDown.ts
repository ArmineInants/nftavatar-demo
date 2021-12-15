import { useState, useEffect } from 'react';

export const useCountDown = (timestamp: number) => {
	const [state, setState] = useState({
		days: '00',
		hours: '00',
		minutes: '00',
		seconds: '00',
		isTimeOver: false,
	});

	useEffect(() => {
		if (timestamp <= 0) {
			return;
		}

		setNewTime();
		const tick = setInterval(() => setNewTime(), 1000);
		return () => clearInterval(tick);
	}, [timestamp]);

	const setNewTime = () => {
		if (timestamp <= +new Date()) {
			setState({
				days: '00',
				hours: '00',
				minutes: '00',
				seconds: '00',
				isTimeOver: true,
			});
			return;
		}

		if (timestamp) {
			const currentTime = new Date().getTime();

			const distanceToDate = timestamp - currentTime;

			const days = Math.floor(distanceToDate / (1000 * 60 * 60 * 24));
			const hours = Math.floor((distanceToDate % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
			const minutes = Math.floor((distanceToDate % (1000 * 60 * 60)) / (1000 * 60));
			const seconds = Math.floor((distanceToDate % (1000 * 60)) / 1000);

			setState({
				days: days.toString().padStart(2, '0'),
				hours: hours.toString().padStart(2, '0'),
				minutes: minutes.toString().padStart(2, '0'),
				seconds: seconds.toString().padStart(2, '0'),
				isTimeOver: false,
			});
		}
	};

	return state;
};
