import { objectToGetParams } from 'utils/url';
import { isMobileOrTablet } from 'utils/responsive';

export const facebookLink = (
	url: string,
	{ quote, hashtag }: { quote?: string; hashtag?: string }
): string => {
	return (
		'https://www.facebook.com/sharer/sharer.php' +
		objectToGetParams({
			u: url,
			quote,
			hashtag,
		})
	);
};

export const twitterLink = (
	url: string,
	{
		title,
		via,
		hashtags = [],
		related = [],
	}: { title?: string; via?: string; hashtags?: string[]; related?: string[] }
): string => {
	return (
		'https://twitter.com/share' +
		objectToGetParams({
			url,
			text: title,
			via,
			hashtags: hashtags.length > 0 ? hashtags.join(',') : undefined,
			related: related.length > 0 ? related.join(',') : undefined,
		})
	);
};

export const redditLink = (url: string, { title }: { title?: string }): string => {
	return (
		'https://www.reddit.com/submit' +
		objectToGetParams({
			url,
			title,
		})
	);
};

export const telegramLink = (url: string, { title }: { title?: string }): string => {
	return (
		(isMobileOrTablet() ? 'tg://msg_url' : 'https://telegram.me/share/url') +
		objectToGetParams({
			url,
			text: title,
		})
	);
};

export const whatsappLink = (
	url: string,
	{ title, separator }: { title?: string; separator?: string }
): string => {
	return (
		(isMobileOrTablet() ? 'whatsapp://send' : 'https://web.whatsapp.com/send') +
		objectToGetParams({
			text: title ? title + separator + url : url,
		})
	);
};
