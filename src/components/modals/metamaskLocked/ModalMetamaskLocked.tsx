import React from 'react';
import { observer } from 'mobx-react-lite';
import { Modal } from 'components/common/modal/Modal';
import { controller } from 'controllers/RootController';
import style from 'components/modals/metamaskLocked/ModalMetamaskLocked.module.scss';
import metaIcon from 'components/modals/metamaskLocked/components/metamaskIcon.svg';

export const ModalMetamaskLocked: React.FC = observer(() => {
	const { isOpenedMetamaskLockedModal, closeMetamaskLockedModal } = controller.registration;
	return (
		<Modal
			header={{
				type: 'text',
				content: '',
			}}
			isOpened={isOpenedMetamaskLockedModal}
			onCancel={closeMetamaskLockedModal}
			contentClassNames={[style.modalContent]}
			maxWidth={'659px'}
			showCancelButton={false}
			showSubmitButton={false}
			isRemovedBottomPadding
			frameless
		>
			<div className={style.content}>
				<div className={style.imgWrapper}>
					<img src={metaIcon} alt={''} />
				</div>
				<h3>Your metamask is locked</h3>
				<p>Please open MetaMask and follow instructions to unlock it</p>
			</div>
		</Modal>
	);
});
