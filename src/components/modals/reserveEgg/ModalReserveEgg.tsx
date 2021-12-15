import React from 'react';
import { observer } from 'mobx-react-lite';
import cx from 'classnames';
import { controller } from 'controllers/RootController';
import { Modal } from 'components/common/modal/Modal';
import { Button } from 'components/common/buttons/Button/Button';
import ReserveEggs from 'static/images/reserveEggs.png';
import style from 'components/modals/reserveEgg/ModalReserveEgg.module.scss';
import { langService } from 'services/LangService';
// import { Timer } from 'components/pages/main/MainPreSale/MainScreen/Timer/Timer';
import { AddCalendarReminder } from 'components/common/CalendarReminder/AddCalendarReminder';
import { viewportScrollTo } from 'utils/viewport';

export const ModalReserveEgg: React.FC = observer(() => {
	// const { appSettings } = controller;
	const { isReserveEggOpened, closeReserveEgg, isPresaleDateNotExpired } = controller.home;
	const onTimerClickHandler = () => {
		closeReserveEgg();
		viewportScrollTo('presale-stages');
	};
	if (isReserveEggOpened && !isPresaleDateNotExpired) {
		closeReserveEgg();
	}

	return (
		<Modal
			header={{
				type: 'image',
				content: ReserveEggs,
				classNames: style.darkHeader,
			}}
			isSubmitEnabled={true}
			isOpened={isReserveEggOpened}
			onCancel={closeReserveEgg}
			showSubmitButton={false}
			showCancelButton={false}
			classNames={[style.darkModal]}
			contentClassNames={[style.darkModalContent]}
			isDarkMode={true}
			isTransparentHeader={true}
		>
			<div className={style.reserve}>
				<h4
					className={cx(
						// 'accent-font-color',
						'headline-semi-small-font',
						style.reserve__title
					)}
				>
					{langService.getTranslationByPath(
						'preSale',
						'MainPage',
						'Whitelist',
						'cartTitle'
					)}
				</h4>
				<p
					className={cx(
						'moon-font-color',
						'body-medium-font',
						style.reserve__description
					)}
				>
					We have developed reservation so there are no gas wars. Reserving an egg today,
					means you already own it
				</p>
				<div className={style.actionWrapper}>
					{/* <div className={style.timer}>
						<Timer
							theme={'darkBobble'}
							onClick={onTimerClickHandler}
							isReminderVisible={false}
						/>
					</div> */}
					<Button
						classNames={[style.reserve__button]}
						buttonType="void"
						size="medium"
						fullWidth
						icon
						onClick={onTimerClickHandler}
					>
						{langService.getTranslationByPath(
							'preSale',
							'MainPage',
							'Whitelist',
							'cartTitle'
						)}
					</Button>
					<AddCalendarReminder />
				</div>
			</div>
		</Modal>
	);
});
