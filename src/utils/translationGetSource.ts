import en from 'constants/translationSource/en.json';
import { get } from 'lodash';
import { ELang } from 'enum/lang';
import { ITranslationData } from 'interfaces/translation/interfaceTranslationData';

const translation = {
	[ELang.en]: en,
};

function translationGetSource<L extends ELang, P1 extends keyof ITranslationData>(
	lang: L,
	path1: ITranslationData[P1] extends Function ? P1 : never
): string;
function translationGetSource<
	L extends ELang,
	P1 extends keyof ITranslationData,
	P2 extends keyof ITranslationData[P1]
>(lang: L, path1: P1, path2: ITranslationData[P1][P2] extends Function ? P2 : never): string;
function translationGetSource<
	L extends ELang,
	P1 extends keyof ITranslationData,
	P2 extends keyof ITranslationData[P1],
	P3 extends keyof ITranslationData[P1][P2]
>(
	lang: L,
	path1: P1,
	path2: P2,
	path3: ITranslationData[P1][P2][P3] extends Function ? P3 : never
): string;
function translationGetSource<
	L extends ELang,
	P1 extends keyof ITranslationData,
	P2 extends keyof ITranslationData[P1],
	P3 extends keyof ITranslationData[P1][P2],
	P4 extends keyof ITranslationData[P1][P2][P3]
>(
	lang: L,
	path1: P1,
	path2: P2,
	path3: P3,
	path4: ITranslationData[P1][P2][P3][P4] extends Function ? P4 : never
): string;
function translationGetSource<
	L extends ELang,
	P1 extends keyof ITranslationData,
	P2 extends keyof ITranslationData[P1],
	P3 extends keyof ITranslationData[P1][P2],
	P4 extends keyof ITranslationData[P1][P2][P3],
	P5 extends keyof ITranslationData[P1][P2][P3][P4]
>(
	lang: L,
	path1: P1,
	path2: P2,
	path3: P3,
	path4: P4,
	path5: ITranslationData[P1][P2][P3][P4] extends Function ? P5 : never
): string;
function translationGetSource(lang: ELang, ...data: any): any {
	const dataString = data.join('.');
	const translationLang = translation[lang];
	if (!translationLang) {
		console.error(`[TRANSLATION] lang file not found ${lang}.json`, translation);
		return dataString;
	}
	const source = get(translationLang, data);
	if (!source && source !== '') {
		// TODO: может typeof?
		console.warn(`[TRANSLATION] key not found for ${dataString} in lang ${lang}.json`, data);
		return dataString;
	}
	return source;
}

export { translationGetSource };
