import mainVideo from 'static/videos/cryptoDragons.mp4';
import { langService } from 'services/LangService';

// export const termsOfUsePath = langService.getTranslationByPath('variable', 'termsOfUsePath');
// export const privacyPolicyPath = langService.getTranslationByPath('variable', 'privacyPolicyPath');
export const avatarPaperPath = '/Novatar_ConceptPaper.pdf';
export const dragonLanguage = '/Kassis_language.pdf';
export const smartContractsPath = langService.getTranslationByPath(
	'variable',
	'smartContractsPath'
);
export const legendPath = langService.getTranslationByPath('variable', 'legendPath');
export const mainVideoPath = mainVideo;
