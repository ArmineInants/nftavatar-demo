import React from 'react';
import { observer } from 'mobx-react-lite';
import { Link } from 'react-router-dom';

import { controller } from 'controllers/RootController';
import { Modal } from 'components/common/modal/Modal';
import style from 'components/modals/userRegistration/ModalUserRegistration.module.scss';
import { langService } from 'services/LangService';
import { isMobileWidth } from 'utils/responsive';
import { Button } from 'components/common/buttons/Button/Button';
import { ERoute } from 'enum/route';
import { EAsyncState } from 'enum/async';

export const ModalUserRegistration: React.FC = observer(() => {
	const { isRegistrationOpened, closeRegistration, registrationState } = controller.registration;

	const buttonWidth = isMobileWidth() ? 328 : 350;

	return (
		<Modal
			header={{
				type: 'text',
				content: langService.getTranslationByPath('auth', 'createAccount'),
			}}
			isOpened={isRegistrationOpened}
			onCancel={controller.registration.closeRegistration}
			description={
				<>
					{'Confirm that you have read and agree to the '}
					<Link
						className={style.modalUserRegistration__link}
						to={ERoute.TermsOfUse}
						onClick={closeRegistration}
					>
						{langService.getTranslationByPath('pages', 'terms', 'title')}
					</Link>
					{' and '}
					<Link
						className={style.modalUserRegistration__link}
						to={ERoute.PrivacyPolicy}
						onClick={closeRegistration}
					>
						{langService.getTranslationByPath('pages', 'privacy', 'title')}
					</Link>
				</>
			}
		>
			<Button
				classNames={[style.modalUserRegistration__button]}
				heightToWidth="xthin"
				height={48}
				width={buttonWidth}
				onClick={controller.registration.register}
				disabled={registrationState === EAsyncState.PENDING}
			>
				Confirm
			</Button>
		</Modal>
	);
});
