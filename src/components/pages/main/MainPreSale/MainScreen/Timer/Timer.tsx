import React from 'react';
import cx from 'classnames';
import style from 'components/pages/main/MainPreSale/MainScreen/Timer/Timer.module.scss';
import { langService } from 'services/LangService';
import { observer } from 'mobx-react-lite';
import { useCountDown } from 'hooks/useCountDown';

import { controller } from 'controllers/RootController';
import { GradientText } from 'components/common/GradientText/GradientText';

import { AddCalendarReminder } from 'components/common/CalendarReminder/AddCalendarReminder';

// const Dots: React.FC = () => {
// 	return (
// 		<div className={style.dots}>
// 			<div className={style.dot} />
// 			<div className={style.dot} />
// 		</div>
// 	);
// };

const ShadowWrapper: React.FC<{ noBackground?: boolean; compact?: boolean }> = ({
	children,
	noBackground,
	compact,
}) => {
	return (
		<div className={cx(style.shadowWrapper, compact ? style.shadowWrapper__compact : '')}>
			{noBackground ? (
				<div className={cx(style.topOpacity, compact ? style.opacityCompact : '')} />
			) : (
				<div className={style.topShadow} />
			)}
			<div className={style.shadowContent}>{children}</div>
			{noBackground ? (
				<div className={cx(style.bottomOpacity, compact ? style.opacityCompact : '')} />
			) : (
				<div className={style.bottomShadow} />
			)}
		</div>
	);
};

const NumberAnimation: React.FC<{ number: number; maxValue: number }> = ({ number, maxValue }) => {
	const addZero = (number: number): string => {
		return number.toString().padStart(2, '0');
	};

	return (
		<div>
			<div className={style['move-up']}>
				{number === maxValue ? '00' : addZero(number + 1)}
			</div>
			<div className={style['move-up']}>{addZero(number)}</div>
		</div>
	);
};

interface ITimer {
	title: string | React.ReactNode;
	deadlineDate: number;
	theme: 'default' | 'bobble' | 'darkBobble' | 'bigBobble';
	onClick?: React.MouseEventHandler<HTMLDivElement>;
	isReminderVisible?: boolean;
	showStage?: boolean;
	noBackground?: boolean;
	compact?: boolean;
}

export const Timer: React.FC<ITimer> = observer(
	({
		title,
		deadlineDate,
		theme,
		onClick,
		isReminderVisible = true,
		showStage,
		noBackground = false,
		compact = false,
	}) => {
		// const {
		// 	date: { days, hours, minutes, seconds, isTimeOver },
		// 	init,
		// } = controller.home.timer;
		const { isInWishlist, isRegistered } = controller.currentUser;

		let updatedDeadlineDate = deadlineDate;
		let time = '2:00';
		if (isInWishlist && isRegistered()) {
			const milliseconds = 15 * 60 * 1000;
			updatedDeadlineDate = updatedDeadlineDate - milliseconds;
			time = '1:45';
		}

		const { days, hours, minutes, seconds, isTimeOver } = useCountDown(updatedDeadlineDate);
		return (
			<div className={style.timerBox}>
				<div
					className={cx(
						style.timerWrapper,
						compact ? style.timerWrapper__compact : '',
						style[theme],
						onClick && style.timerWrapper__pointerHover,
						showStage && style.timerWrapper__stage
					)}
					onClick={onClick}
				>
					{title && (
						<div className={style.title}>
							<div />
							<p>{title}</p>
							<div />
						</div>
					)}
					{showStage && (
						<div className={cx(style.stageTitle, 'ravine-font-color')}>
							<GradientText>Stage 3</GradientText>
						</div>
					)}
					<div className={style.timer}>
						<div
							className={cx(
								style.days,
								style.number,
								noBackground ? style.transparentNumber : style.lightNumber,
								compact ? style.number__compact : ''
							)}
						>
							{/*<span className={style.question} />*/}
							<span>{days}</span>
							<span className={style.footnote}>
								{langService.getTranslationByPath('common', 'days')}
							</span>
						</div>
						{/* <Dots /> */}
						<div
							className={cx(
								style.hours,
								style.number,
								noBackground ? style.transparentNumber : style.lightNumber,
								compact ? style.number__compact : ''
							)}
						>
							{/*<span className={style.question} />*/}
							<span>{hours}</span>
							<span className={style.footnote}>
								{langService.getTranslationByPath('common', 'hours')}
							</span>
						</div>
						{/* <Dots /> */}
						<div
							className={cx(
								style.minutes,
								style.number,
								noBackground ? style.transparentNumber : style.lightNumber,
								compact ? style.number__compact : ''
							)}
						>
							{/*<span className={style.question} />*/}
							<span>{minutes}</span>
							<span className={style.footnote}>
								{langService.getTranslationByPath('common', 'minutes')}
							</span>
						</div>
						{/* <Dots /> */}
						<div
							className={cx(
								style.seconds,
								style.number,
								noBackground ? style.transparentNumber : style.lightNumber,
								compact ? style.number__compact : ''
							)}
						>
							{/*<span className={style.question} />*/}
							{isTimeOver ? (
								<span>{seconds}</span>
							) : (
								<ShadowWrapper noBackground={noBackground} compact={compact}>
									<NumberAnimation
										key={seconds}
										number={+seconds}
										maxValue={59}
									/>
								</ShadowWrapper>
							)}
							<span
								className={cx(style.footnote, compact ? style.secondsCompact : '')}
							>
								{langService.getTranslationByPath('common', 'seconds')}
							</span>
						</div>
					</div>
					{(theme === 'bobble' || theme === 'darkBobble' || theme === 'bigBobble') && (
						<div
							className={cx(
								style.bobbleTitleWrapper,
								showStage && style.bobbleTitleWrapper__stageBobbleWrapper
							)}
						>
							<div
								className={cx(
									style.bobbleTitle,
									showStage && style.bobbleTitle__stageBobble
								)}
							>
								{`February 27, ${time} PM EST`}
							</div>
						</div>
					)}
				</div>
				{isReminderVisible && (
					<AddCalendarReminder classStyle={showStage ? style.calendarStageStyle : ''} />
				)}
			</div>
		);
	}
);
