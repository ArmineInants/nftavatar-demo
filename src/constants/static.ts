import mainVideo from 'static/videos/NOVATARS_PROMO_004.mp4';
import mainScreenVideo from 'static/videos/Novatar_MainPage_3.mp4';
import { langService } from 'services/LangService';

export const avatarPaperPath = '/Novatar_Paper.pdf';
export const smartContractsPath = langService.getTranslationByPath(
	'variable',
	'smartContractsPath'
);
export const legendPath = langService.getTranslationByPath('variable', 'legendPath');
export const mainVideoPath = mainVideo;
export const mainScreenVideoPath = mainScreenVideo;
