import React from 'react';
import { Modal } from 'components/common/modal/Modal';
import { Button } from 'components/common/buttons/Button/Button';
import { observer } from 'mobx-react-lite';
import { langService } from 'services/LangService';
import { controller } from 'controllers/RootController';
import ThreeDragons from 'static/images/ThreeDragons.png';
import cx from 'classnames';
import style from 'components/modals/installOtherBrowser/InstallOtherBrowser.module.scss';

export const InstallOtherBrowser: React.FC = observer(() => {
	const { isBrowserNotSupportedOpened, closeBrowserNotSupported } = controller.registration;

	const chromeDownloadLink = 'https://www.google.com/intl/en/chrome/';
	const firefoxDownloadLink = 'https://www.mozilla.org/en-US/firefox/new/';

	return (
		<Modal
			isOpened={isBrowserNotSupportedOpened}
			onCancel={closeBrowserNotSupported}
			header={{
				type: 'image',
				content: ThreeDragons,
			}}
		>
			<div className={style.otherBrowserModal}>
				<h1
					className={cx(
						'headline-semi-small-font',
						'highlight-font-color-primary',
						style.title
					)}
				>
					{langService.getTranslationByPath('auth', 'wrongBrowser')}
				</h1>
				<p className={cx('body-medium-font', 'moon-font-color', style.description)}>
					{langService.getTranslationByPath('auth', 'onlyChromeOrFirefox')}
				</p>
				<a
					className={style.link}
					target="_blank"
					rel="noreferrer"
					href={chromeDownloadLink}
				>
					<Button fontSize="small" size="small" elevation={false} fullWidth>
						{langService.getTranslationByPath('auth', 'downloadChrome')}
					</Button>
				</a>
				<a
					className={style.link}
					target="_blank"
					rel="noreferrer"
					href={firefoxDownloadLink}
				>
					<Button fontSize="small" size="small" elevation={false} fullWidth>
						{langService.getTranslationByPath('auth', 'downloadFirefox')}
					</Button>
				</a>
			</div>
		</Modal>
	);
});
