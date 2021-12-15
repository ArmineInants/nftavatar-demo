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

	const reminderUrl = `https://calendar.google.com/calendar/u/0/r/eventedit?text=CryptoDragons+Pre+Sale&details=For+us+it+was+very+vital+to+organize+the+Eggs%E2%80%99+minting+in+a+way+that+we+can+eliminate+gas+wars,+that%E2%80%99s+why+we+developed+a+unique+reservation+system+for+our+10K+Dragon+Eggs.+%0A%0AThis+system+allows+to+get+an+Egg+before+public+sales+and+then+you+can+mint+it+at+your+suitable+time!%0A%0AThis+is+the+Final+Stage+of+Reservation.+%0A%0AThere+will+be+NO+ADDITIONAL+MINTING+PRICE+during+the+Mint+day.+%0A%0AVisit+our+official+pages:%0A%E2%80%93+Website:+cryptodragons.com%0A%E2%80%93+Twitter:+@cryptodragons%0A%E2%80%93+Discord:+%23cryptodragons&dates=20211128T170000Z/20211128T171000Z`;

	const addToCalendar = () => {
		window.open(reminderUrl, '_blank');
	};

	return (
		<span className={cx(style.addReminder, classStyle)} onClick={addToCalendar}>
			<ReminderIcon /> Add reminder to your calendar
		</span>
	);
};
