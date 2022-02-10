import mainVideo from 'static/videos/test.mp4';
import { langService } from 'services/LangService';

export const avatarPaperPath = '/Novatar_Paper.pdf';
export const smartContractsPath = langService.getTranslationByPath(
	'variable',
	'smartContractsPath'
);
export const legendPath = langService.getTranslationByPath('variable', 'legendPath');
export const mainVideoPath = mainVideo;
