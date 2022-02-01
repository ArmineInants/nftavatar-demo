import React from 'react';
import { ReminderIcon } from 'components/common/icons/ReminderIcon';
import cx from 'classnames';
import style from 'components/common/CalendarReminder/AddCalendarReminder.module.scss';

type TRangeCalendarProps = {
	classStyle?: string;
};

export const AddCalendarReminder: React.FC<TRangeCalendarProps> = ({ classStyle }) => {
	const reminderUrl = ``;

	const addToCalendar = () => {
		window.open(reminderUrl, '_blank');
	};

	return (
		<span className={cx(style.addReminder, classStyle)} onClick={addToCalendar}>
			<ReminderIcon /> Add reminder to your calendar
		</span>
	);
};
