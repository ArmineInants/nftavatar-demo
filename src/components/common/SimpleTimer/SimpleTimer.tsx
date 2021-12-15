import React from 'react';

import style from 'components/common/SimpleTimer/SimpleTimer.module.scss';
import { useCountDown } from 'hooks/useCountDown';

interface ISimpleTimer {
	timestamp: number;
}

export const SimpleTimer: React.FC<ISimpleTimer> = ({ timestamp }) => {
	const { days, hours, minutes, seconds } = useCountDown(timestamp);

	return (
		<div className={style.simpleTimerWrapper}>
			{days} : {hours} : {minutes} : {seconds}
		</div>
	);
};
