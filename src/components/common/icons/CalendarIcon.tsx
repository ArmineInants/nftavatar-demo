import React from 'react';

import Calendar from 'static/icons/CalendarIcon.svg';
import PurpleCalendar from 'static/icons/CalendarPurpleIcon.svg';
import LittleCalendar from 'static/icons/LittleCalendarIcon.svg';

export const CalendarIcon: React.FC = () => {
	return <img alt="" src={Calendar} />;
};

export const CalendarPurpleIcon: React.FC = () => {
	return <img alt="" src={PurpleCalendar} />;
};

export const LittleCalendarIcon: React.FC = () => {
	return <img alt="" src={LittleCalendar} />;
};
