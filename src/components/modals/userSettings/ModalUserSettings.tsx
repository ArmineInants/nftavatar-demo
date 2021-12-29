import React, { useRef } from 'react';
import { observer } from 'mobx-react-lite';
import cx from 'classnames';
import { Modal } from 'components/common/modal/Modal';
import { controller } from 'controllers/RootController';
import style from 'components/modals/userSettings/ModalUserSettings.module.scss';
import { Button } from 'components/common/buttons/Button/Button';

export const ModalUserSettings: React.FC = observer(() => {
	const modalContentNode = useRef<HTMLDivElement>(null);
	const { isOpenedSettingsModal, closeSettingsModal, walletId } = controller.userProfile;
	const {disableWallet} = controller.wallet
	console.log(isOpenedSettingsModal)

	return (
		<Modal
			header={{
				type: 'text',
				content: 'Settings',
			}}
			isOpened={isOpenedSettingsModal}
			onCancel={() => {
				closeSettingsModal();
			}}
			contentClassNames={[style.modalContent]}
			maxWidth={'464px'}
			showCancelButton={false}
			showSubmitButton={false}
			isRemovedBottomPadding
		>
			<div ref={modalContentNode} className={style.ModalUserSettings}>
				<h4
					className={cx(
						'body-font-18',
						style.wallet
					)}
				>
					{ walletId ? `Wallet: ${walletId.substring(0, 4)}...${walletId.substring(walletId.length - 5, walletId.length)}` : 'Wallet:'}
				</h4>

				<div className={style.buttons}>

					<Button
						classNames={[style.buttons__submit]}
						onClick={disableWallet}
						size="medium"
						fontSize="small"
						buttonType={'transparent'}
						heightToWidth='xthin'
						height={48}
						widht={350}
						// disabled={!isValidForm}
					>
						Disconnect wallet
					</Button>
				</div>
				<p
					className={cx(
						'body-font-12',
						'moon-font-color',
						style.ModalUserSettingsDescription
					)}
				>
					Your Avatars will not be lost. They will still be held in your wallet and you will be able to reconnect this wallet to Baby in the future as you know your seed phrases.
				</p>
			</div>
		</Modal>
	);
});
