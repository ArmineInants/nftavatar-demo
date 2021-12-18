import React from 'react';
import cx from 'classnames';

import styles from 'components/common/Socials/Socials.module.scss';

import { ReactComponent as FacebookColored } from 'static/icons/Socials/colored/facebook.svg';
import { ReactComponent as InstagramColored } from 'static/icons/Socials/colored/instagram.svg';
import { ReactComponent as TwitterColored } from 'static/icons/Socials/colored/twitter.svg';
import { ReactComponent as RedditColored } from 'static/icons/Socials/colored/reddit.svg';
// import { ReactComponent as YoutubeColored } from 'static/icons/Socials/colored/youtube.svg';
//import { ReactComponent as TelegramColored } from 'static/icons/Socials/colored/telegram.svg';

import { ReactComponent as FacebookDark } from 'static/icons/Socials/dark/facebook.svg';
import { ReactComponent as InstagramDark } from 'static/icons/Socials/dark/instagram.svg';
import { ReactComponent as TwitterDark } from 'static/icons/Socials/dark/twitter.svg';
import { ReactComponent as RedditDark } from 'static/icons/Socials/dark/reddit.svg';
// import { ReactComponent as YoutubeDark } from 'static/icons/Socials/dark/youtube.svg';
//import { ReactComponent as TelegramDark } from 'static/icons/Socials/dark/telegram.svg';
import { ReactComponent as DiscordWhite } from 'static/icons/Socials/white/discord.svg';
// import { ReactComponent as OpenSeaWhite } from 'static/icons/Socials/white/open_sea.svg';
import { ReactComponent as TwitterWhite } from 'static/icons/Socials/white/twitter.svg';
import { ReactComponent as TwitterWhiteBox } from 'static/icons/Socials/box/twitter.svg';
import { ReactComponent as DiscordWhiteBox } from 'static/icons/Socials/box/discord.svg';
import { ReactComponent as InstagramWhiteBox } from 'static/icons/Socials/box/instagram.svg';
// import { ReactComponent as OpenSeaWhiteBox } from 'static/icons/Socials/box/open_sea.svg';

import {
	FACEBOOK_LINK,
	INSTAGRAM_LINK,
	REDDIT_lINK,
	TWITTER_LINK,
	// YOUTUBE_LINK,
	//TELEGRAM_LINK,
	DISCORD_LINK,
	// OPENSEA_LINK,
} from 'constants/socials';

interface SocialsProps {
	theme?: 'colored' | 'dark' | 'short';
	listClass?: string;
}

// NOTE: инстаграм и ютюб временно выключены по требованию

export const Socials: React.FC<SocialsProps> = ({ theme, listClass }) => {
	const icons: { [key: string]: { icon: React.FC; link: string } } = {};

	switch (theme) {
		case 'colored':
			icons.twitter = {
				icon: TwitterColored,
				link: TWITTER_LINK,
			};
			icons.facebook = {
				icon: FacebookColored,
				link: FACEBOOK_LINK,
			};
			icons.instagram = {
				icon: InstagramColored,
				link: INSTAGRAM_LINK,
			};
			icons.reddit = {
				icon: RedditColored,
				link: REDDIT_lINK,
			};
			// icons.youtube = YoutubeColored;
			/*			icons.telegram = {
				icon: TelegramColored,
				link: TELEGRAM_LINK,
			};*/
			break;
		case 'dark':
			// icons.instagram = InstagramDark;
			icons.twitter = {
				icon: TwitterDark,
				link: TWITTER_LINK,
			};
			icons.facebook = {
				icon: FacebookDark,
				link: FACEBOOK_LINK,
			};
			icons.instagram = {
				icon: InstagramDark,
				link: INSTAGRAM_LINK,
			};
			icons.reddit = {
				icon: RedditDark,
				link: REDDIT_lINK,
			};
			// icons.youtube = YoutubeDark;
			/*			icons.telegram = {
				icon: TelegramDark,
				link: TELEGRAM_LINK,
			};*/
			break;
		case 'short':
			// icons.openSea = {
			// 	icon: OpenSeaWhite,
			// 	link: OPENSEA_LINK,
			// };
			icons.instagram = {
				icon: InstagramDark,
				link: INSTAGRAM_LINK,
			};
			icons.twitter = {
				icon: TwitterWhite,
				link: TWITTER_LINK,
			};
			icons.discord = {
				icon: DiscordWhite,
				link: DISCORD_LINK,
			};
			break;
		default:
			icons.twitter = {
				icon: TwitterWhiteBox,
				link: TWITTER_LINK,
			};
			icons.discord = {
				icon: DiscordWhiteBox,
				link: DISCORD_LINK,
			};
			// icons.openSea = {
			// 	icon: OpenSeaWhiteBox,
			// 	link: OPENSEA_LINK,
			// };
			icons.instagram = {
				icon: InstagramWhiteBox,
				link: INSTAGRAM_LINK,
			};
			break;
	}

	return (
		<ul
			className={cx(
				styles.socials,
				listClass,
				theme === 'dark' && styles['socials--dark'],
				theme === 'colored' && styles['socials--colored'],
				theme === 'short' && styles['socials--short']
			)}
		>
			{Object.entries(icons).map(([name, item]) => (
				<li
					className={cx(
						theme === 'short' && 'hover-transformation',
						theme === 'colored' && styles[`link__${name}`]
					)}
					key={name}
				>
					<a
						className={cx(styles['socials__link'])}
						target="_blank"
						rel="noreferrer"
						id={`${name}_${theme}`}
						href={item.link}
					>
						<item.icon />
					</a>
				</li>
			))}
		</ul>
	);
};
