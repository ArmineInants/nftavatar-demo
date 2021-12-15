import style from 'components/common/buttons/ShareButton/ShareButton.module.scss';
import cx from 'classnames';
import {
	facebookLink,
	redditLink,
	telegramLink,
	twitterLink,
	whatsappLink,
} from 'utils/getShareLink';
import React from 'react';

export enum ESocial {
	FACEBOOK = 'FACEBOOK',
	TWITTER = 'TWITTER',
	REDDIT = 'REDDIT',
	DISCORD = 'DISCORD',
	TELEGRAM = 'TELEGRAM',
	WHATSAPP = 'WHATSAPP',
}

function windowOpen(
	url: string,
	{ height, width, ...configRest }: { height: number; width: number; [key: string]: any },
	onClose?: (dialog: Window | null) => void
) {
	const config: { [key: string]: string | number } = {
		height,
		width,
		location: 'no',
		toolbar: 'no',
		status: 'no',
		directories: 'no',
		menubar: 'no',
		scrollbars: 'yes',
		resizable: 'no',
		centerscreen: 'yes',
		chrome: 'yes',
		...configRest,
	};

	const shareDialog = window.open(
		url,
		'',
		Object.keys(config)
			.map((key) => `${key}=${config[key]}`)
			.join(', ')
	);

	if (onClose) {
		const interval = window.setInterval(() => {
			try {
				if (shareDialog === null || shareDialog.closed) {
					window.clearInterval(interval);
					onClose(shareDialog);
				}
			} catch (e) {
				/* eslint-disable no-console */
				console.error(e);
				/* eslint-enable no-console */
			}
		}, 1000);
	}

	return shareDialog;
}

const share = (url: string, type: ESocial, onShareWindowClose?: () => void) => {
	let link = null;
	switch (type) {
		case ESocial.FACEBOOK:
			link = facebookLink(url, {});
			break;
		case ESocial.TWITTER:
			link = twitterLink(url, {});
			break;
		case ESocial.REDDIT:
			link = redditLink(url, {});
			break;
		case ESocial.TELEGRAM:
			link = telegramLink(url, {});
			break;
		case ESocial.WHATSAPP:
			link = whatsappLink(url, {});
			break;
	}

	const windowConfig = {
		height: 560,
		width: 800,
	};

	if (!link) return;
	windowOpen(link, windowConfig, onShareWindowClose);
};

interface IShareButtonProps {
	url: string;
	type: ESocial;
	onShareWindowClose?: () => void;
}

export const ShareButton: React.FC<IShareButtonProps> = ({ url, type, onShareWindowClose }) => {
	const buttonClass = cx({
		[style.shareButton]: true,
		[style[type]]: true,
	});

	return <div className={buttonClass} onClick={() => share(url, type, onShareWindowClose)} />;
};
