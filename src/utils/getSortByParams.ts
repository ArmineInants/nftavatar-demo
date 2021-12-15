import { EDragonListType, EDragonSort } from 'interfaces/Dragon';

export const getSortByParams = (listType: EDragonListType): EDragonSort[] => {
	switch (listType) {
		case EDragonListType.DEFAULT:
			return [EDragonSort.PRICE, EDragonSort.TYPE, EDragonSort.LIKES];
		case EDragonListType.WAITING_DRAGONS:
		case EDragonListType.ARENA_PICK_DRAGONS:
			return [EDragonSort.TYPE, EDragonSort.WON];
		case EDragonListType.MARKETPLACE_EGGS:
			return [EDragonSort.PRICE];
		default:
			return [];
	}
};
