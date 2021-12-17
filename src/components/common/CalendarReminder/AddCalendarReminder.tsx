import React from 'react';
import { ReminderIcon } from 'components/common/icons/ReminderIcon';
import cx from 'classnames';
import style from 'components/common/CalendarReminder/AddCalendarReminder.module.scss';

type TRangeCalendarProps = {
	classStyle?: string;
};

export const AddCalendarReminder: React.FC<TRangeCalendarProps> = ({ classStyle }) => {
	//const { presaleDate } = controller.home;

	// const googlePresaleDate = new Date(presaleDate).toISOString().replace(/[.:-]+/g, '');
	// const googlePresaleDatePlus10 = new Date(presaleDate + 600000)
	// .toISOString()
	// .replace(/[.:-]+/g, '');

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
