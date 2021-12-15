import React, { useState } from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';

import { Button } from 'components/common/buttons/Button/Button';

import style from 'components/common/CookieConsent/CookieConsent.module.scss';

import { langService } from 'services/LangService';
import { controller } from 'controllers/RootController';

const COOKIE_CONSENT_KEY = 'cookieConsentAccepted';

export const CookieConsent: React.FC = observer(() => {
	const [shouldShowConsent, setShouldShowConsent] = useState<boolean>(
		!Boolean(controller.storage.getItem(COOKIE_CONSENT_KEY))
	);

	const acceptCookieConsent = () => {
		controller.storage.setItem(COOKIE_CONSENT_KEY, 'true');

		setShouldShowConsent(false);
	};

	return (
		<div
			className={cx(style.cookieConsent, shouldShowConsent && style['cookieConsent--opened'])}
		>
			<div className={style.cookieConsent__messageWrapper}>
				<span
					className={cx('body-small-font', style.cookieConsent__messageWrapper__message)}
				>
					{langService.getTranslationByPath('common', 'cookieConsent')}
				</span>
				<div className={style.cookieConsent__messageWrapper__buttons}>
					<Button
						classNames={[style.cookieConsent__messageWrapper__button]}
						onClick={() => setShouldShowConsent(false)}
						size="large"
						fontSize="small"
						elevation={false}
					>
						{langService.getTranslationByPath('common', 'hide')}
					</Button>
					<Button
						classNames={[style.cookieConsent__messageWrapper__button]}
						onClick={() => acceptCookieConsent()}
						size="large"
						fontSize="small"
						buttonType="void"
					>
						{langService.getTranslationByPath('common', 'accept')}
					</Button>
				</div>
			</div>
		</div>
	);
});
