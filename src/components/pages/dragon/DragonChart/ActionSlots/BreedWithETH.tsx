import React from 'react';

import { Button } from 'components/common/buttons/Button/Button';
import { langService } from 'services/LangService';
import { DragonPageController } from 'controllers/dragon/DragonPageController';

const BUTTON_TEXT = langService.getTranslationByPath('common', 'breedNow');

type TBreedWithETHProps = Pick<DragonPageController, 'selectMyBreedDragon'>;

export const BreedWithETH: React.FC<TBreedWithETHProps> = ({ selectMyBreedDragon }) => {
	return (
		<Button buttonType="void" fontSize="small" onClick={selectMyBreedDragon}>
			{BUTTON_TEXT}
		</Button>
	);
};
