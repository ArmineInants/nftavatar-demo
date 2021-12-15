import React from 'react';
import DatePicker, { ReactDatePickerProps } from 'react-datepicker';

import 'react-datepicker/dist/react-datepicker.css';
import style from 'components/common/Calendar/Calendar/Calendar.module.scss';

import { CalendarHeader } from 'components/common/Calendar/CalendarHeader/CalendarHeader';

interface CalendarProps extends ReactDatePickerProps {
	className?: string;
}

export const Calendar: React.FC<CalendarProps> = ({ className, ...props }) => {
	return (
		<DatePicker
			formatWeekDay={(nameOfDay) => nameOfDay.substr(0, 3).toUpperCase()}
			calendarStartDay={1}
			renderCustomHeader={(data) => <CalendarHeader {...data} />}
			calendarClassName={[style.calendar, className ? className : ''].join(' ')}
			{...props}
		/>
	);
};
