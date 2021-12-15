import React, { useRef } from 'react';
import cx from 'classnames';

import { Calendar } from 'components/common/Calendar/Calendar/Calendar';

import style from 'components/common/Calendar/RangeCalendar/RangeCalendar.module.scss';

import { EWindowEvent } from 'enum/windowEvents';

import { WindowHandler } from 'components/utils/WindowHandler/WindowHandler';

type TRangeCalendarProps = {
	startDate: Date | null;
	endDate: Date | null;
	onSelect: ([startDate, endDate]: [Date | null, Date | null]) => void;
	onCancel: () => void;
	minDate?: Date;
	maxDate?: Date;
};

export const RangeCalendar: React.FC<TRangeCalendarProps> = ({
	startDate,
	endDate,
	onSelect,
	onCancel,
	minDate,
	maxDate,
}) => {
	const calendarRef = useRef(null);

	const dateChange = ([startDate, endDate]: [Date, Date]) => {
		onSelect([startDate, endDate]);
	};

	const closeCalendar = (event: Event) => {
		// @ts-ignore
		if (calendarRef.current && !calendarRef.current.contains(event.target)) {
			onCancel();
		}
	};

	return (
		<>
			<WindowHandler event={EWindowEvent.click} callback={closeCalendar} />
			<div ref={calendarRef} className={style.rangeCalendar}>
				<Calendar
					className={cx(style.rangeCalendar__range, style.rangeCalendar__start)}
					selected={startDate}
					onChange={dateChange}
					selectsRange
					startDate={startDate}
					endDate={endDate}
					maxDate={maxDate}
					minDate={minDate}
					fixedHeight
					inline
				/>
				<Calendar
					className={cx(style.rangeCalendar__range)}
					selected={endDate}
					onChange={dateChange}
					selectsRange
					startDate={startDate}
					endDate={endDate}
					maxDate={maxDate}
					minDate={startDate}
					fixedHeight
					inline
				/>
			</div>
		</>
	);
};
