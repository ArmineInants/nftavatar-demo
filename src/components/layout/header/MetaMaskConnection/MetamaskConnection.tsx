import React from 'react';
import cx from 'classnames';
import style from 'components/layout/header/MetaMaskConnection/MetamaskConnection.module.scss';
import { EWalletStatus } from 'enum/web3';
import { langService } from 'services/LangService';

interface IMetamaskConnection {
	walletStatus: EWalletStatus;
}

const getWalletConnectionLabel = (status: EWalletStatus) => {
	switch (status) {
		case EWalletStatus.CONNECTING:
			return 'Wallet Connecting';
		case EWalletStatus.CONNECTED:
			return langService.getTranslationByPath('common', 'walletConnected');
		case EWalletStatus.NO_WALLET:
			return langService.getTranslationByPath('common', 'noWallet');
		case EWalletStatus.LOCKED:
			return langService.getTranslationByPath('common', 'walletLocked');
	}
};

export const MetamaskConnection: React.FC<IMetamaskConnection> = ({ walletStatus }) => {
	return (
		<div
			className={cx(
				style.metamaskConnectionWrapper,
				walletStatus === EWalletStatus.CONNECTED || walletStatus === EWalletStatus.CONNECTING
					? style.metamaskConnectionWrapper__success
					: style.metamaskConnectionWrapper__error,
				'body-micro-font'
			)}
		>
			{getWalletConnectionLabel(walletStatus)}
		</div>
	);
};
