import mainVideo from 'static/videos/NOVATARS_PROMO_004.mp4';
import profileVideo from 'static/videos/morph_comp.mp4';
import mainScreenVideo from 'static/videos/Novatar_MainPage_7.mp4';
import mainScreenPoster from 'static/images/poster.png';
import profilePoster from 'static/images/profile_poster.jpeg';
import { langService } from 'services/LangService';

export const avatarPaperPath = '/Novatar_Paper.pdf';
export const smartContractsPath = langService.getTranslationByPath(
	'variable',
	'smartContractsPath'
);
export const legendPath = langService.getTranslationByPath('variable', 'legendPath');
export const mainVideoPath = mainVideo;
export const mainScreenVideoPath = mainScreenVideo;
export const mainScreenVideoPoster = mainScreenPoster;
export const profileVideoPath = profileVideo;
export const profileVideoPoster = profilePoster;
