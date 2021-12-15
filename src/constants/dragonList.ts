import { dragonTypeLabel } from 'constants/dragon';
import { EDragonType, IDragonAttributes } from 'interfaces/Dragon';
import { map } from 'lodash';

export const dragonTypeCheckboxItems = map(EDragonType, (t) => {
	return {
		label: dragonTypeLabel[t],
		value: t,
	};
});

export const attributesDefault: IDragonAttributes = {
	0: [],
	1: [],
	2: [],
	3: [],
	4: [],
	5: [],
	6: [],
	7: [],
	8: [],
	9: [],
	10: [],
	11: [],
	12: [],
	13: [],
	14: [],

	15: [],
	16: [],
	17: [],
	18: [],
	19: [],

	20: [],
	21: [],
	22: [],
	23: [],
	24: [],
};

export const accordionsStateDefault = {
	0: false,
	1: false,
	2: false,
	3: false,
	4: false,
	5: false,
	6: false,
	7: false,
	8: false,
	9: false,
	10: false,
	11: false,
	12: false,
	13: false,
	14: false,

	15: false,
	16: false,
	17: false,
	18: false,
	19: false,

	20: false,
	21: false,
	22: false,
	23: false,
	24: false,
};

export const maxSelectedItems = 15;
