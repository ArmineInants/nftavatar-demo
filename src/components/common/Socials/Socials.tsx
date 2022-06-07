import React from 'react';
import cx from 'classnames';

import styles from 'components/common/Socials/Socials.module.scss';

import { ReactComponent as Instagram } from 'static/icons/Socials/box/instagram.svg';
import { ReactComponent as Discord } from 'static/icons/Socials/box/discord.svg';
import { ReactComponent as Twitter } from 'static/icons/Socials/box/twitter-box.svg';
import { DISCORD_LINK, INSTAGRAM_LINK, TWITTER_LINK } from 'constants/socials';

export enum socialTypes {
	discord = 'discord',
	twitter = 'twitter',
	instagram = 'instagram',
}

interface SocialsProps {
	theme?: 'bordered';
	withBorder?: boolean;
	withAdaptive?: boolean;
	listClass?: string;
	iconsList?: socialTypes[];
}

// NOTE: ютуб временно выключены по требованию

export const Socials: React.FC<SocialsProps> = ({
	theme,
	listClass,
	withBorder = false,
	iconsList,
	withAdaptive = false,
}) => {
	const icons: { [key: string]: { icon: React.FC; link: string } } = {
		twitter: {
			icon: Twitter,
			link: TWITTER_LINK,
		},
		discord: {
			icon: Discord,
			link: DISCORD_LINK,
		},
		instagram: {
			icon: Instagram,
			link: INSTAGRAM_LINK,
		},
	};
	let iconsToMap = Object.keys(icons);
	if (iconsList) {
		iconsToMap = iconsList;
	}

	return (
		<ul
			className={cx(styles.socials, listClass, {
				[styles[`socials--${theme}`]]: theme,
			})}
		>
			{iconsToMap.map((icon) => {
				const name = icon;
				const item = icons[icon];
				return (
					<li key={name}>
						<a
							className={cx(
								styles['socials__link'],
								theme === 'bordered' && styles.bordered,
								withAdaptive && styles.adaptive
							)}
							target="_blank"
							rel="noreferrer"
							id={`${name}_${theme}`}
							href={item.link}
						>
							<item.icon />
						</a>
					</li>
				);
			})}
		</ul>
	);
};
