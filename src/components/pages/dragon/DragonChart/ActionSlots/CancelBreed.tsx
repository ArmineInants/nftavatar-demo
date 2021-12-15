import React from 'react';

import { RightArrowIcon } from 'components/common/icons/RightArrowIcon';
import { Button } from 'components/common/buttons/Button/Button';
import { langService } from 'services/LangService';
import { EAsyncState } from 'enum/async';

const BUTTON_TEXT = langService.getTranslationByPath('dragon', 'cancelBreed');
const ICON_SIZE = 16;
const ICON_COLOR = '#C4C4C4';
const ICON_SIDE = 'right';
const ICON_GAP = 9;

type TCancelBreedProps = {
	onClick: () => void;
	transactionState: EAsyncState;
	isLockedByTransaction: boolean | undefined;
};

export const CancelBreed: React.FC<TCancelBreedProps> = ({
	onClick,
	transactionState,
	isLockedByTransaction,
}) => (
	<Button
		buttonType="default"
		fontSize="small"
		icon={{
			component: <RightArrowIcon fill={ICON_COLOR} width={ICON_SIZE} height={ICON_SIZE} />,
			side: ICON_SIDE,
			gap: ICON_GAP,
		}}
		isLoading={transactionState === EAsyncState.PENDING || isLockedByTransaction}
		onClick={onClick}
	>
		{BUTTON_TEXT}
	</Button>
);
