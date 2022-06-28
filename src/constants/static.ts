import mainVideo from 'static/videos/NOVATARS_PROMO_004.mp4';
import profileVideo from 'static/videos/morph_comp.mp4';
import mainScreenPoster from 'static/images/poster.jpg';
import profilePoster from 'static/images/profile_poster.jpeg';
import { langService } from 'services/LangService';

import timesScreenVideo from 'static/videos/Novatar_TimeSquare.mp4';
import timesScreenMobileVideo from 'static/videos/Novatar_TimeSquare_mobile.mp4';
import timesScreenPoster from 'static/images/timesPoster.jpg';
import timesScreenPosterModal from 'static/images/timesVideoPoster.png';

const staticHost = 'https://media.thenovatar.com/novatar';
const tempStaticHost = `${window.location.origin}/temp`;

export const avatarPaperPath = '/Novatar_Paper.pdf';
export const smartContractsPath = langService.getTranslationByPath(
	'variable',
	'smartContractsPath'
);
export const legendPath = langService.getTranslationByPath('variable', 'legendPath');
export const mainVideoPath = mainVideo;
export const mainScreenVideoPath = `${staticHost}/MainPage.mp4`;
export const mainScreenMobileVideoPath = `${staticHost}/MainPage_mobile.mp4`;
export const mainScreenVideoPoster = mainScreenPoster;
export const graffitiPath = `${tempStaticHost}/graffiti_v1.json`;
export const graffitiWallPath = `${tempStaticHost}/graffiti-wall_v1`;
export const comicsVideoPath = `${tempStaticHost}/comics_v1.mp4`;

export const timesVideoPath = timesScreenVideo;
export const timesMobileVideoPath = timesScreenMobileVideo;
export const timesVideoPoster = timesScreenPoster;
export const timesVideoPosterModal = timesScreenPosterModal;
export const profileVideoPath = profileVideo;
export const profileVideoPoster = profilePoster;
