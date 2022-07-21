type Item = string | number

type SelectedI = {
	set: Set<Item> | null
	key: string | null
}

const selectedDef = {
	set: null,
	key: null,
}

class ResilientError extends Error {
}

class Resilient {
	private static _collSets: Map<string, Set<Item>> = new Map();

	private static _hasStorage = !!window.localStorage;

	private _selected: SelectedI = selectedDef

	// private _col: Set<Item>;
	//
	// private _key: string;
	//
	// private _call: boolean = false;

	private static _convArrayToSet(array: Item[]): Set<Item> {
		const set = new Set<Item>();
		array.forEach(e => set.add(e));
		return set;
	}

	private static _update(key: string, set: Set<Item>) {
		const items = Array.from(set.keys());
		window.localStorage.setItem(key, JSON.stringify(items));
	}

	private static setItem(key, item, set): void {
		set.add(item);
		Resilient._update(key, set);
	}

	private static removeItem(key, item, set): void {
		set.delete(item);
		Resilient._update(key, set);
	}

	/**
	 * Get values by specified key from local storage.
	 * if local storage has no specified key it returns Set with empty values
	 * @param key {string} LS collection key
	 * @private
	 */
	private static _restore(key: string): Set<Item> {
		if (Resilient._collSets.has(key))
			//@ts-ignore
			return Resilient._collSets.get(key)

		const items = JSON.parse(window.localStorage.getItem(key) || '[]');
		const set = Resilient._convArrayToSet(items);
		Resilient._collSets.set(key, set);

		return set;
	}

	public col(key: string): Resilient {
		if (!Resilient._hasStorage) {
			throw new ResilientError(`window.localStorage is not supported on this browser`);
		}

		this._selected.set = Resilient._restore(key)
		this._selected.key = key;
		return this;
	}

	public has(item: Item): boolean {
		if (!this._selected.set)
			throw new ResilientError(`Error: Collection is not selected. Call method has() before method col().`);

		const res = this._selected.set.has(item)
		this._selected = selectedDef
		return res
	}

	public set(item: Item): void {
		const { set, key }  = this._selected

		if (!set)
			throw new ResilientError(`Error: Collection is not selected. Call method has() before method col().`);

		Resilient.setItem(key, item, set)
		this._selected = selectedDef
	}

	public delete(item: Item): void {
		const { set, key }  = this._selected

		if (!set)
			throw new ResilientError(`Error: Collection is not selected. Call method has() before method col().`);

		Resilient.removeItem(key, item, set)
		this._selected = selectedDef
	}
}

export {
	Resilient,
};
