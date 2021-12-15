import { EDragonParent } from 'enum/dragonList';
import { langService } from 'services/LangService';

const alternativeTypes = {
	[EDragonParent.FATHER]: 'sire',
	[EDragonParent.MOTHER]: 'dame',
};

export const getParentLabel = (type: EDragonParent, isAlternativeType?: boolean): string => {
	return langService.getTranslationByPath(
		'dragon',
		'parentType',
		isAlternativeType ? alternativeTypes[type] : type
	);
};
