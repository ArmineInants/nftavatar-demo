import React, { useEffect, useState } from 'react';
import cx from 'classnames';
import { getMonth, getYear } from 'date-fns';
import range from 'lodash/range';

import style from 'components/common/Calendar/CalendarHeader/CalendarHeader.module.scss';

import { Dropdown } from 'components/common/Dropdown/Dropdown';

type TCalendarHeaderProps = {
	date: Date;
	changeYear(year: number): void;
	changeMonth(month: number): void;
};

const months = [
	'January',
	'February',
	'March',
	'April',
	'May',
	'June',
	'July',
	'August',
	'September',
	'October',
	'November',
	'December',
];

export const CalendarHeader: React.FC<TCalendarHeaderProps> = ({
	date,
	changeYear,
	changeMonth,
}) => {
	const years = range(2021, getYear(new Date()) + 1, 1);

	useEffect(() => {
		setMonthState(months[getMonth(date)]);
		setYearState(getYear(date));
	}, [date]);

	const [monthState, setMonthState] = useState<string>(months[getMonth(date)]);
	const [yearState, setYearState] = useState<number>(getYear(date));
	const [isOpenedMonthDropdown, setIsOpenedMonthDropdown] = useState<boolean>(false);
	const [isOpenedYearDropdown, setIsOpenedYearDropdown] = useState<boolean>(false);

	return (
		<div className={style.calendarHeader}>
			<div className={style.calendarHeader__month}>
				<Dropdown
					buttonClassNames={style.dropdownCalendar__buttons}
					openStateClassName={style['dropdownCalendar__buttons--active']}
					childClassNames={style.dropdownCalendar__child}
					textFieldValue={monthState}
					isOpened={isOpenedMonthDropdown}
					onChangeOpenState={() => setIsOpenedMonthDropdown(true)}
					onButtonClick={(currentState) => {
						if (currentState) setIsOpenedMonthDropdown(false);
					}}
				>
					<ul className={style.dropdownCalendar__child__list}>
						{months.map((month: string, index) => (
							<li
								className={cx(
									style.dropdownCalendar__child__list__item,
									monthState === month &&
										style['dropdownCalendar__child__list__item--selected']
								)}
								key={month}
								value={month}
								onClick={() => {
									changeMonth(index);
									setIsOpenedMonthDropdown(false);
								}}
							>
								{month}
							</li>
						))}
					</ul>
				</Dropdown>
			</div>

			<div className={style.calendarHeader__year}>
				<Dropdown
					buttonClassNames={style.dropdownCalendar__buttons}
					openStateClassName={style['dropdownCalendar__buttons--active']}
					childClassNames={style.dropdownCalendar__child}
					textFieldValue={yearState.toString()}
					isOpened={isOpenedYearDropdown}
					onChangeOpenState={() => setIsOpenedYearDropdown(true)}
					onButtonClick={(currentState) => {
						if (currentState) setIsOpenedYearDropdown(false);
					}}
				>
					<ul className={style.dropdownCalendar__child__list}>
						{years.map((year: number) => (
							<li
								className={cx(
									style.dropdownCalendar__child__list__item,
									yearState === year &&
										style['dropdownCalendar__child__list__item--selected']
								)}
								key={year}
								value={year}
								onClick={() => {
									changeYear(year);
									setIsOpenedYearDropdown(false);
								}}
							>
								{year}
							</li>
						))}
					</ul>
				</Dropdown>
			</div>
		</div>
	);
};
