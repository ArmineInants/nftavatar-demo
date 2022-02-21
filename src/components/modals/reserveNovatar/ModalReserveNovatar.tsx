import React from 'react';
import { observer } from 'mobx-react-lite';
import cx from 'classnames';
import { controller } from 'controllers/RootController';
import { Modal } from 'components/common/modal/Modal';
import { Button } from 'components/common/buttons/Button/Button';
import style from 'components/modals/reserveNovatar/ModalReserveNovatar.module.scss';
import { langService } from 'services/LangService';
import { AddCalendarReminder } from 'components/common/CalendarReminder/AddCalendarReminder';
import { viewportScrollTo } from 'utils/viewport';

export const ModalReserveNovatar: React.FC = observer(() => {
	const { isReserveNovatarOpened, closeReserveNovatar } = controller.home;
	const onTimerClickHandler = () => {
		closeReserveNovatar();
		viewportScrollTo('presale-stages');
	};
	if (isReserveNovatarOpened) {
		closeReserveNovatar();
	}

	return (
		<Modal
			header={{
				type: 'image',
				content: '',
				classNames: style.darkHeader,
			}}
			isSubmitEnabled={true}
			isOpened={isReserveNovatarOpened}
			onCancel={closeReserveNovatar}
			showSubmitButton={false}
			showCancelButton={false}
			classNames={[style.darkModal]}
			contentClassNames={[style.darkModalContent]}
			isDarkMode={true}
			isTransparentHeader={true}
		>
			<div className={style.reserve}>
				<h4 className={cx('headline-semi-small-font', style.reserve__title)}>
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
					We have developed reservation so there are no gas wars. Reserving an novatar
					today, means you already own it
				</p>
				<div className={style.actionWrapper}>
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
