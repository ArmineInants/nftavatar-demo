import React from 'react';

import { Button } from 'components/common/buttons/Button/Button';
import { langService } from 'services/LangService';
import { EAsyncState } from 'enum/async';

const BUTTON_TEXT = langService.getTranslationByPath('common', 'buyWithEth');

type TBuyWithETHProps = {
	onClick: () => void;
	transactionState: EAsyncState;
};

export const BuyWithETH: React.FC<TBuyWithETHProps> = ({ onClick, transactionState }) => (
	<Button
		buttonType="void"
		fontSize="small"
		onClick={onClick}
		isLoading={transactionState === EAsyncState.PENDING}
		loadingSettings={{
			addonAfter: <span>Purchase</span>,
		}}
		disabled={transactionState === EAsyncState.ERROR}
	>
		{BUTTON_TEXT}
	</Button>
);
