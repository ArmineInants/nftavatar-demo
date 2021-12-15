import { EEggType } from 'interfaces/Egg';
import { langService } from 'services/LangService';

export const eggTypeLabel = {
	[EEggType.Random]: langService.getTranslationByPath('egg', 'type', 'random'),
	[EEggType.Epic]: langService.getTranslationByPath('egg', 'type', 'epic'),
	[EEggType.Legendary]: langService.getTranslationByPath('egg', 'type', 'legendary'),
	[EEggType.Rare]: langService.getTranslationByPath('egg', 'type', 'rare'),
};
