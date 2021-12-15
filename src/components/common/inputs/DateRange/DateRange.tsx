import React, { useState, useEffect } from 'react';

import { formatDate } from 'utils/formatDate';

import style from 'components/common/inputs/DateRange/DateRange.module.scss';

import { CalendarPurpleIcon } from 'components/common/icons/CalendarIcon';
import { Modal } from 'components/common/modal/Modal';
import { RangeCalendar } from 'components/common/Calendar/RangeCalendar/RangeCalendar';
import { Button } from 'components/common/buttons/Button/Button';

import { isMobileWidth, isMobileOrTablet } from 'utils/responsive';
import { formatSecToDate } from 'utils/formatDate';
import { langService } from 'services/LangService';

type TDateRangeProps = {
	selectedDateStart?: number;
	selectedDateEnd?: number;
	minDate: Date;
	maxDate?: Date;
	onSelect?: (dateFrom: Date, dateTo: Date) => void;
};

export const DateRange: React.FC<TDateRangeProps> = ({
	minDate,
	maxDate = new Date(),
	selectedDateStart,
	selectedDateEnd,
	onSelect,
}) => {
	const [isCalendarVisible, setCalendarVisibility] = useState(false);

	const [startDate, setStartDate] = useState<Date | null>(null);
	const [endDate, setEndDate] = useState<Date | null>(null);

	useEffect(() => {
		const selectedDateStartAsDate = selectedDateStart
			? formatSecToDate(selectedDateStart)
			: minDate;
		const selectedDateEndAsDate = selectedDateEnd ? formatSecToDate(selectedDateEnd) : maxDate;

		setStartDate(selectedDateStartAsDate);
		setEndDate(selectedDateEndAsDate);
	}, [selectedDateStart, selectedDateEnd]);

	return (
		<div className={style.dateRange}>
			<div
				className={style.dateRange__control}
				onClick={() => setCalendarVisibility(!isCalendarVisible)}
			>
				<div className={style.dateRange__control__inputs}>
					<div className={style.dateRange__control__inputs__date}>
						{startDate && formatDate(startDate.toDateString(), 'd MMMM yyyy')}
					</div>
					<div className={style.dateRange__control__inputs__delimeter}>-</div>
					<div className={style.dateRange__control__inputs__date}>
						{endDate && formatDate(endDate.toDateString(), 'd MMMM yyyy')}
					</div>
				</div>
				<div className={style.dateRange__control__icon}>
					<CalendarPurpleIcon />
				</div>
			</div>
			{isCalendarVisible &&
				(isMobileOrTablet() && isMobileWidth() ? (
					<Modal
						isOpened={true}
						onCancel={() => undefined}
						header={{
							type: 'text',
							content: 'Выберите дату',
							classNames: style.modalHeader,
						}}
						footer={
							<div className={style.modalFooter}>
								<Button
									classNames={[style.modalFooterButton]}
									buttonType="void"
									onClick={() =>
										startDate &&
										endDate &&
										onSelect &&
										onSelect(startDate, endDate)
									}
									fullWidth={true}
									fontSize="small"
								>
									{langService.getTranslationByPath('common', 'select')}
								</Button>
							</div>
						}
					>
						<RangeCalendar
							startDate={startDate}
							endDate={endDate}
							minDate={minDate}
							maxDate={maxDate}
							onCancel={() => setCalendarVisibility(false)}
							onSelect={([startDate, endDate]) => {
								setStartDate(startDate);
								setEndDate(endDate);
							}}
						/>
					</Modal>
				) : (
					<div className={style.dateRange__calendar}>
						<RangeCalendar
							startDate={startDate}
							endDate={endDate}
							minDate={minDate}
							maxDate={maxDate}
							onCancel={() => setCalendarVisibility(false)}
							onSelect={([startDate, endDate]) => {
								setStartDate(startDate);
								setEndDate(endDate);

								if (startDate && endDate) {
									onSelect && onSelect(startDate, endDate);
									setCalendarVisibility(false);
								}
							}}
						/>
					</div>
				))}
		</div>
	);
};
