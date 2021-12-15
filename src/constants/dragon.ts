import { EDragonType, IDragonAttributes } from 'interfaces/Dragon';
import { langService } from 'services/LangService';

export const dragonTypeLabel = {
	[EDragonType.Common]: langService.getTranslationByPath('dragon', 'type', 'common'),
	[EDragonType.Rare]: langService.getTranslationByPath('dragon', 'type', 'rare'),
	[EDragonType.Epic]: langService.getTranslationByPath('dragon', 'type', 'epic'),
	[EDragonType.Legendary]: langService.getTranslationByPath('dragon', 'type', 'legendary'),
};

export const dragonXAttributes: Partial<keyof IDragonAttributes>[] = [
	0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14,
];

export const dragonYAttributes: Partial<keyof IDragonAttributes>[] = [15, 16, 17, 18, 19];

export const dragonZAttributes: Partial<keyof IDragonAttributes>[] = [20, 21, 22, 23, 24];

export const geneLevels = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

export const attrDefault = 'llllllllllllllllllllllll';

export const attrSeparator = 'l';
