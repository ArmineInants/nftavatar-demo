import React from 'react';
import { observer } from 'mobx-react-lite';

import { Modal } from 'components/common/modal/Modal';
import { Button } from 'components/common/buttons/Button/Button';
import { controller } from 'controllers/RootController';
import { EWalletName } from 'enum/web3';
import { isMobileWidth } from 'utils/responsive';
import MathWallet from 'static/icons/Wallets/MathWallet.svg';

import style from './ModalMetamaskLocked.module.scss';

const DownloadMathWallet: React.FC = observer(() => {
	const {
		isOpenedDownloadMathWalletModal,
		closeDownloadMathWalletModal,
	} = controller.registration;
	const buttonWidth = isMobileWidth() ? 328 : 350;

	const handleClick = () => {
		window.open('https://mathwallet.org/', '_blank');
	};

	return (
		<Modal
			header={{
				type: 'text',
				content: 'Download Mathwallet',
			}}
			isOpened={isOpenedDownloadMathWalletModal}
			onCancel={closeDownloadMathWalletModal}
			contentClassNames={[style.modalContent]}
			description="For authorization, download Mathwallet or you can connect via Metamask"
		>
			<Button
				buttonType="transparent"
				onClick={handleClick}
				heightToWidth="xthin"
				height={48}
				width={buttonWidth}
				classNames={[style.button]}
			>
				<img
					className={style.icon}
					src={MathWallet}
					alt="MathWallet icon"
				/>
				{`download ${EWalletName.MathWallet}`}
			</Button>
		</Modal>
	);
});

export default DownloadMathWallet;
