import React from 'react';
import { observer } from 'mobx-react-lite';

import style from 'components/modals/noDragonsForArena/NoDragonsForArenaModal.module.scss';
import { controller } from 'controllers/RootController';
import { Modal } from 'components/common/modal/Modal';
import { Button } from 'components/common/buttons/Button/Button';
import { ERoute } from 'enum/route';
import { langService } from 'services/LangService';

export const NoDragonsForArenaModal: React.FC = observer(() => {
	const { isOpenedNoDragonsModal, closeNoDragonsModal } = controller.arena;

	const okAction = () => {
		closeNoDragonsModal();
	};

	const goMarketAction = () => {
		closeNoDragonsModal();
		controller.router.changePage(ERoute.Marketplace);
	};

	return (
		<Modal
			isOpened={isOpenedNoDragonsModal}
			onCancel={closeNoDragonsModal}
			header={{
				type: 'text',
				content: 'Impossble to add a dragon',
				classNames: style.header,
			}}
		>
			<div className={style.contentWrapper}>
				<div className={style.text}>Для участия в боях Вам нужен свободный дракон!</div>
				<div className={style.buttonsWrapper}>
					<div className={style.button}>
						<Button size={'medium'} fullWidth onClick={okAction}>
							{langService.getTranslationByPath('common', 'ok')}
						</Button>
					</div>
					<div className={style.button}>
						<Button
							buttonType={'void'}
							size={'medium'}
							fullWidth
							onClick={goMarketAction}
						>
							{langService.getTranslationByPath('common', 'goMarket')}
						</Button>
					</div>
				</div>
			</div>
		</Modal>
	);
});
