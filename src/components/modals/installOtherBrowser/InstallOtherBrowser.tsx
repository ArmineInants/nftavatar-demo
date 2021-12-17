import React from 'react';
import { Modal } from 'components/common/modal/Modal';
import { Button } from 'components/common/buttons/Button/Button';
import { observer } from 'mobx-react-lite';
import { langService } from 'services/LangService';
import { controller } from 'controllers/RootController';
import style from 'components/modals/installOtherBrowser/InstallOtherBrowser.module.scss';
import { isMobileWidth } from 'utils/responsive';

export const InstallOtherBrowser: React.FC = observer(() => {
	const { isBrowserNotSupportedOpened, closeBrowserNotSupported } = controller.registration;

	const chromeDownloadLink = 'https://www.google.com/intl/en/chrome/';
	const firefoxDownloadLink = 'https://www.mozilla.org/en-US/firefox/new/';
	const buttonWidth = isMobileWidth() ? 328 : 350;

	return (
		<Modal
			isOpened={isBrowserNotSupportedOpened}
			onCancel={closeBrowserNotSupported}
			header={{
				type: 'text',
				content: 'Safari doesn\'t support',
			}}
			description={langService.getTranslationByPath('auth', 'onlyChromeOrFirefox')}
		>
			<div className={style.otherBrowserModal}>
				<a
					className={style.link}
					target="_blank"
					rel="noreferrer"
					href={chromeDownloadLink}
				>
					<Button
						buttonType="transparent"
						widht={buttonWidth}
						heightToWidth="xthin"
					>
						{langService.getTranslationByPath('auth', 'downloadChrome')}
					</Button>
				</a>
				<a
					className={style.link}
					target="_blank"
					rel="noreferrer"
					href={firefoxDownloadLink}
				>
					<Button
						buttonType="transparent"
						widht={buttonWidth}
						heightToWidth="xthin"
					>
						{langService.getTranslationByPath('auth', 'downloadFirefox')}
					</Button>
				</a>
			</div>
		</Modal>
	);
});
