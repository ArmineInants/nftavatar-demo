import { EEggType } from 'interfaces/Egg';
import { eggTypeLabel } from 'constants/egg';
import { map } from 'lodash';

export const eggTypeCheckboxItems = map(EEggType, (t) => {
	return {
		label: eggTypeLabel[t],
		value: t,
	};
});
