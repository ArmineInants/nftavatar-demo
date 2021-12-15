import React from 'react';
import { observer } from 'mobx-react-lite';

import { controller } from 'controllers/RootController';
import { Modal } from 'components/common/modal/Modal';
import { ERoute } from 'enum/route';
import { langService } from 'services/LangService';

export const ModalGoToMarket: React.FC = observer(() => {
	const { isOpenedGoToMarketModal, closeGoToMarketModal } = controller.arena;
	const { changePage } = controller.router;

	const handleSubmit = (): void => {
		changePage(ERoute.Marketplace);
		closeGoToMarketModal();
	};

	return (
		<Modal
			isOpened={isOpenedGoToMarketModal}
			maxWidth="420px"
			header={{
				type: 'text',
				content: langService.getTranslationByPath('pages', 'arena', 'needFreeDragon'),
			}}
			submitLabel={langService.getTranslationByPath('common', 'goMarket')}
			cancelLabel={langService.getTranslationByPath('common', 'ok')}
			onSubmit={handleSubmit}
			onCancel={closeGoToMarketModal}
			isSubmitEnabled
			showCancelButton
		/>
	);
});
