import React from 'react';
import { observer } from 'mobx-react-lite';
import { Modal } from 'components/common/modal/Modal';
import { controller } from 'controllers/RootController';
import style from 'components/modals/disableWallet/ModalDisableWallet.module.scss';
import { Button } from 'components/common/buttons/Button/Button';
import { langService } from 'services/LangService';

export const ModalDisableWallet: React.FC = observer(() => {
	const { isOpenedDisabledWalletModal, disableWallet, closeDisableWalletModal } =
		controller.wallet;
	const { walletId } = controller.currentUser;
	const walletString = !!walletId && walletId !== null ? `(${walletId.slice(0, 7)}...)` : '';
	return (
		<Modal
			header={{
				type: 'text',
				content: langService.getTranslationByPath(
					'profile',
					'settings',
					'disconnectWallet'
				),
			}}
			isOpened={isOpenedDisabledWalletModal}
			onCancel={closeDisableWalletModal}
			isSubmitEnabled={true}
			submitLabel={langService.getTranslationByPath('common', 'submit')}
			maxWidth={'464px'}
			showSubmitButton={false}
			showCancelButton={false}
			isRemovedBottomPadding
		>
			<div className={style.disableWallet}>
				<p className="body-medium-font moon-font-color">
					{langService.getTranslationText(
						(path) => path('profile', 'settings', 'disconnectWalletDescription'),
						(t) => t(walletString)
					)}
				</p>
				<br />
				<p className="body-medium-font moon-font-color">
					{langService.getTranslationByPath(
						'profile',
						'settings',
						'disconnectWalletErasionDescription'
					)}
				</p>
				<br />
				<p className="body-medium-font moon-font-color">
					{langService.getTranslationByPath(
						'profile',
						'settings',
						'disconnectWalletLostDescription'
					)}
				</p>
				<div className={style.disableWallet__buttons}>
					<Button
						onClick={closeDisableWalletModal}
						size="medium"
						fontSize="small"
						elevation={false}
					>
						{langService.getTranslationByPath('common', 'cancel')}
					</Button>
					<Button
						classNames={[style.disableWallet__buttons__confirm]}
						onClick={() => {
							disableWallet();
							closeDisableWalletModal();
						}}
						buttonType="void"
						size="medium"
						fontSize="small"
					>
						{langService.getTranslationByPath('common', 'confirm')}
					</Button>
				</div>
			</div>
		</Modal>
	);
});
