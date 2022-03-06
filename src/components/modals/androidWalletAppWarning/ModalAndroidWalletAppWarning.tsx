import React from 'react';
import { observer } from 'mobx-react-lite';
import { controller } from 'controllers/RootController';
import { Modal } from 'components/common/modal/Modal';
import Metamask from 'static/icons/Wallets/Metamask.svg';
import style from 'components/modals/androidWalletAppWarning/ModalAndroidWalletAppWarning.module.scss';
import { Button } from 'components/common/buttons/Button/Button';
import { EWalletName } from 'enum/web3';
import { Checkbox } from 'components/common/inputs/Checkbox/Checkbox';

export const ModalAndroidWalletAppWarning: React.FC = observer(() => {
	const {
		isAndroidWalletAppWarningOpened,
		closeAndroidWalletAppWarning,
		androidWalletAppWarningCallback,
	} = controller.home;

	const walletsSuggestions = [
		{
			to: 'https://play.google.com/store/apps/details?id=io.metamask',
			icon: Metamask,
			iconAlt: 'Metamask icon',
			text: EWalletName.Metamask,
		},
	];

	const handleOKClick = () => {
		androidWalletAppWarningCallback();
		closeAndroidWalletAppWarning();
	};

	const handleCheck = (event: React.ChangeEvent<HTMLInputElement>) => {
		const { setItem, removeItem } = controller.storage;
		if (event.target.checked) {
			setItem('NOT_SHOW_DAPP_WARNING_MODAL', event.target.checked.toString());
		} else {
			removeItem('NOT_SHOW_DAPP_WARNING_MODAL');
		}
	};

	return (
		<Modal
			header={{
				type: 'text',
				content: 'dApp warning',
			}}
			isOpened={isAndroidWalletAppWarningOpened}
			onCancel={closeAndroidWalletAppWarning}
			contentClassNames={[style.modalContent]}
			showCancelButton={false}
			showSubmitButton={false}
			isRemovedBottomPadding
		>
			<div className={style.content}>
				<p>
					Before continuing the connection, make sure that you have at least one wallet
					installed on your phone for initialization. <br />
					We suggest using the most popular Metamask application.
					<br />
					If you still can’t connect to your wallet via a mobile device, just use a
					desktop browser.
				</p>
				<div className={style.walletLinks}>
					{walletsSuggestions.map((wallet, index) => (
						<Button
							key={index}
							buttonType="transparent"
							classNames={[style.button]}
							to={wallet.to}
							height={48}
						>
							<img
								className={style.buttonIcon}
								src={wallet.icon}
								alt={wallet.iconAlt}
							/>
							{wallet.text}
						</Button>
					))}
				</div>
				<Button classNames={[style.okButton]} onClick={handleOKClick} height={48}>
					OK
				</Button>

				<div className={style.checkboxWrapper}>
					<Checkbox onChange={handleCheck}>
						<span>Don’t show this window again</span>
					</Checkbox>
				</div>
			</div>
		</Modal>
	);
});
