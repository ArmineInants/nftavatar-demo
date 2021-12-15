import React from 'react';
import { ITranslationData } from 'interfaces/translation/interfaceTranslationData';
import { DEFAULT_LANG } from 'constants/main';
import { ELang } from 'enum/lang';
import { formatText } from 'utils/formatText';
import { formatReactNode } from 'utils/formatReactNode';
import { translationGetSource } from 'utils/translationGetSource';

declare function getTranslationTextKey<P1 extends keyof ITranslationData>(
	path1: ITranslationData[P1] extends Function ? P1 : never
): ITranslationData[P1];
declare function getTranslationTextKey<
	P1 extends keyof ITranslationData,
	P2 extends keyof ITranslationData[P1]
>(
	path1: P1,
	path2: ITranslationData[P1][P2] extends Function ? P2 : never
): ITranslationData[P1][P2];
declare function getTranslationTextKey<
	P1 extends keyof ITranslationData,
	P2 extends keyof ITranslationData[P1],
	P3 extends keyof ITranslationData[P1][P2]
>(
	path1: P1,
	path2: P2,
	path3: ITranslationData[P1][P2][P3] extends Function ? P3 : never
): ITranslationData[P1][P2][P3];
declare function getTranslationTextKey<
	P1 extends keyof ITranslationData,
	P2 extends keyof ITranslationData[P1],
	P3 extends keyof ITranslationData[P1][P2],
	P4 extends keyof ITranslationData[P1][P2][P3]
>(
	path1: P1,
	path2: P2,
	path3: P3,
	path4: ITranslationData[P1][P2][P3][P4] extends Function ? P4 : never
): ITranslationData[P1][P2][P3][P4];
declare function getTranslationTextKey<
	P1 extends keyof ITranslationData,
	P2 extends keyof ITranslationData[P1],
	P3 extends keyof ITranslationData[P1][P2],
	P4 extends keyof ITranslationData[P1][P2][P3],
	P5 extends keyof ITranslationData[P1][P2][P3][P4]
>(
	path1: P1,
	path2: P2,
	path3: P3,
	path4: P4,
	path5: ITranslationData[P1][P2][P3][P4][P5] extends Function ? P5 : never
): ITranslationData[P1][P2][P3][P4][P5];

type IGetTranslationTextKey = typeof getTranslationTextKey;
type IGetTranslationTextFunction<A extends any[]> = (...data: { [K in keyof A]: string }) => string;

declare function getTranslationText<
	GT1 extends (getTranslation: IGetTranslationTextKey) => ReturnType<GT1>
>(
	key1: GT1,
	combiner: (translation1: IGetTranslationTextFunction<Parameters<ReturnType<GT1>>>) => string
): string;
declare function getTranslationText<
	GT1 extends (getTranslation: IGetTranslationTextKey) => ReturnType<GT1>,
	GT2 extends (getTranslation: IGetTranslationTextKey) => ReturnType<GT2>
>(
	key1: GT1,
	key2: GT2,
	combiner: (
		translation1: IGetTranslationTextFunction<Parameters<ReturnType<GT1>>>,
		translation2: IGetTranslationTextFunction<Parameters<ReturnType<GT2>>>
	) => string
): string;
declare function getTranslationText<
	GT1 extends (getTranslation: IGetTranslationTextKey) => ReturnType<GT1>,
	GT2 extends (getTranslation: IGetTranslationTextKey) => ReturnType<GT2>,
	GT3 extends (getTranslation: IGetTranslationTextKey) => ReturnType<GT3>
>(
	key1: GT1,
	key2: GT2,
	key3: GT3,
	combiner: (
		translation1: IGetTranslationTextFunction<Parameters<ReturnType<GT1>>>,
		translation2: IGetTranslationTextFunction<Parameters<ReturnType<GT2>>>,
		translation3: IGetTranslationTextFunction<Parameters<ReturnType<GT3>>>
	) => string
): string;
declare function getTranslationText<
	GT1 extends (getTranslation: IGetTranslationTextKey) => ReturnType<GT1>,
	GT2 extends (getTranslation: IGetTranslationTextKey) => ReturnType<GT2>,
	GT3 extends (getTranslation: IGetTranslationTextKey) => ReturnType<GT3>,
	GT4 extends (getTranslation: IGetTranslationTextKey) => ReturnType<GT4>
>(
	key1: GT1,
	key2: GT2,
	key3: GT3,
	key4: GT4,
	combiner: (
		translation1: IGetTranslationTextFunction<Parameters<ReturnType<GT1>>>,
		translation2: IGetTranslationTextFunction<Parameters<ReturnType<GT2>>>,
		translation3: IGetTranslationTextFunction<Parameters<ReturnType<GT3>>>,
		translation4: IGetTranslationTextFunction<Parameters<ReturnType<GT4>>>
	) => string
): string;
declare function getTranslationText<
	GT1 extends (getTranslation: IGetTranslationTextKey) => ReturnType<GT1>,
	GT2 extends (getTranslation: IGetTranslationTextKey) => ReturnType<GT2>,
	GT3 extends (getTranslation: IGetTranslationTextKey) => ReturnType<GT3>,
	GT4 extends (getTranslation: IGetTranslationTextKey) => ReturnType<GT4>,
	GT5 extends (getTranslation: IGetTranslationTextKey) => ReturnType<GT5>
>(
	key1: GT1,
	key2: GT2,
	key3: GT3,
	key4: GT4,
	key5: GT5,
	combiner: (
		translation1: IGetTranslationTextFunction<Parameters<ReturnType<GT1>>>,
		translation2: IGetTranslationTextFunction<Parameters<ReturnType<GT2>>>,
		translation3: IGetTranslationTextFunction<Parameters<ReturnType<GT3>>>,
		translation4: IGetTranslationTextFunction<Parameters<ReturnType<GT4>>>,
		translation5: IGetTranslationTextFunction<Parameters<ReturnType<GT5>>>
	) => string
): string;

declare function getTranslationReactNodeKey<P1 extends keyof ITranslationData>(
	path1: ITranslationData[P1] extends Function ? P1 : never
): ITranslationData[P1];
declare function getTranslationReactNodeKey<
	P1 extends keyof ITranslationData,
	P2 extends keyof ITranslationData[P1]
>(
	path1: P1,
	path2: ITranslationData[P1][P2] extends Function ? P2 : never
): ITranslationData[P1][P2];
declare function getTranslationReactNodeKey<
	P1 extends keyof ITranslationData,
	P2 extends keyof ITranslationData[P1],
	P3 extends keyof ITranslationData[P1][P2]
>(
	path1: P1,
	path2: P2,
	path3: ITranslationData[P1][P2][P3] extends Function ? P3 : never
): ITranslationData[P1][P2][P3];
declare function getTranslationReactNodeKey<
	P1 extends keyof ITranslationData,
	P2 extends keyof ITranslationData[P1],
	P3 extends keyof ITranslationData[P1][P2],
	P4 extends keyof ITranslationData[P1][P2][P3]
>(
	path1: P1,
	path2: P2,
	path3: P3,
	path4: ITranslationData[P1][P2][P3][P4] extends Function ? P4 : never
): ITranslationData[P1][P2][P3][P4];
declare function getTranslationReactNodeKey<
	P1 extends keyof ITranslationData,
	P2 extends keyof ITranslationData[P1],
	P3 extends keyof ITranslationData[P1][P2],
	P4 extends keyof ITranslationData[P1][P2][P3],
	P5 extends keyof ITranslationData[P1][P2][P3][P4]
>(
	path1: P1,
	path2: P2,
	path3: P3,
	path4: P4,
	path5: ITranslationData[P1][P2][P3][P4][P5] extends Function ? P5 : never
): ITranslationData[P1][P2][P3][P4][P5];

type IGetTranslationReactNodeKey = typeof getTranslationReactNodeKey;

declare function getTranslationReactNode<
	GT1 extends (getTranslation: IGetTranslationReactNodeKey) => ReturnType<GT1>
>(key1: GT1, combiner: (translation1: ReturnType<GT1>) => React.ReactNode): React.ReactNode;
declare function getTranslationReactNode<
	GT1 extends (getTranslation: IGetTranslationReactNodeKey) => ReturnType<GT1>,
	GT2 extends (getTranslation: IGetTranslationReactNodeKey) => ReturnType<GT2>
>(
	key1: GT1,
	key2: GT2,
	combiner: (translation1: ReturnType<GT1>, translation2: ReturnType<GT2>) => React.ReactNode
): React.ReactNode;
declare function getTranslationReactNode<
	GT1 extends (getTranslation: IGetTranslationReactNodeKey) => ReturnType<GT1>,
	GT2 extends (getTranslation: IGetTranslationReactNodeKey) => ReturnType<GT2>,
	GT3 extends (getTranslation: IGetTranslationReactNodeKey) => ReturnType<GT3>
>(
	key1: GT1,
	key2: GT2,
	key3: GT3,
	combiner: (
		translation1: ReturnType<GT1>,
		translation2: ReturnType<GT2>,
		translation3: ReturnType<GT3>
	) => React.ReactNode
): React.ReactNode;
declare function getTranslationReactNode<
	GT1 extends (getTranslation: IGetTranslationReactNodeKey) => ReturnType<GT1>,
	GT2 extends (getTranslation: IGetTranslationReactNodeKey) => ReturnType<GT2>,
	GT3 extends (getTranslation: IGetTranslationReactNodeKey) => ReturnType<GT3>,
	GT4 extends (getTranslation: IGetTranslationReactNodeKey) => ReturnType<GT4>
>(
	key1: GT1,
	key2: GT2,
	key3: GT3,
	key4: GT4,
	combiner: (
		translation1: ReturnType<GT1>,
		translation2: ReturnType<GT2>,
		translation3: ReturnType<GT3>,
		translation4: ReturnType<GT4>
	) => React.ReactNode
): React.ReactNode;
declare function getTranslationReactNode<
	GT1 extends (getTranslation: IGetTranslationReactNodeKey) => ReturnType<GT1>,
	GT2 extends (getTranslation: IGetTranslationReactNodeKey) => ReturnType<GT2>,
	GT3 extends (getTranslation: IGetTranslationReactNodeKey) => ReturnType<GT3>,
	GT4 extends (getTranslation: IGetTranslationReactNodeKey) => ReturnType<GT4>,
	GT5 extends (getTranslation: IGetTranslationReactNodeKey) => ReturnType<GT5>
>(
	key1: GT1,
	key2: GT2,
	key3: GT3,
	key4: GT4,
	key5: GT5,
	combiner: (
		translation1: ReturnType<GT1>,
		translation2: ReturnType<GT2>,
		translation3: ReturnType<GT3>,
		translation4: ReturnType<GT4>,
		translation5: ReturnType<GT5>
	) => React.ReactNode
): React.ReactNode;

class LangService {
	private __guestLang: ELang = DEFAULT_LANG;
	private __viewerLang: { [viewerId: string]: ELang } = {};
	private __viewerId: string | null = null;

	public get = (): ELang => {
		const viewerId = this.getViewerId();
		if (!viewerId) {
			return this.getGuestLang();
		} else {
			return this.__viewerLang[viewerId];
		}
	};

	public getGuestLang = (): ELang => {
		return this.__guestLang;
	};

	public set = (viewerId: string | null, lang: ELang) => {
		if (!viewerId) {
			this.__guestLang = lang;
		} else {
			this.__viewerLang[viewerId] = lang;
		}
		// this.__viewerId = viewerId;
	};

	public setViewer = (viewerId: string | null) => {
		this.__viewerId = viewerId;
	};

	public getViewerId = (): string | null => {
		return this.__viewerId;
	};

	public getTranslationText: typeof getTranslationText = (...data: any) => {
		const combiner = data[data.length - 1];
		const translations = data.slice(0, -1);
		// создаем коллбэк для получения перевода по ключу на основе языка
		const getTranslation = (...paths: string[]): string => {
			// @ts-ignore
			return translationGetSource(this.get(), ...paths); // TODO: убрать ts ignore
		};
		const combinerArguments: any = [];
		translations.forEach((item: any, i: number) => {
			const translation = item(getTranslation);
			combinerArguments[i] = (...params: string[]): string =>
				formatText(translation, ...params);
		});
		return combiner(...combinerArguments);
	};

	public getTranslationByPath = (...key: string[]) => {
		// @ts-ignore
		return translationGetSource(this.get(), ...key);
	};

	public getTranslationReactNode: typeof getTranslationReactNode = (...data: any) => {
		const combiner = data[data.length - 1];
		const translations = data.slice(0, -1);
		// создаем коллбэк для получения перевода по ключу на основе языка
		const getTranslation = (...paths: string[]): string => {
			// @ts-ignore
			return translationGetSource(this.get(), ...paths); // TODO: убрать ts ignore
		};
		const combinerArguments: any = [];
		translations.forEach((item: any, i: number) => {
			const translation = item(getTranslation);
			combinerArguments[i] = (...params: React.ReactNode[]): React.ReactNode =>
				formatReactNode(translation, ...params);
		});
		return combiner(...combinerArguments);
	};
}

const langService = new LangService();

export { langService };
