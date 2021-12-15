import { addSeconds, format } from 'date-fns';

export const formatDate = (date: string | number, type = 'd MMM, yyyy, h:mm aaa'): string =>
	format(new Date(date), type);

export const formatSec = (val: number): string => {
	return format(addSeconds(new Date(0), val), 'mm:ss');
};

export const formatDateToSec = (val: Date): number => val.getTime() / 1000;
export const formatSecToDate = (val: number): Date => new Date(val * 1000);

export const removeHoursMinSec = (date: Date): Date => {
	date.setHours(0);
	date.setMinutes(0);
	date.setSeconds(0);
	return date;
};
