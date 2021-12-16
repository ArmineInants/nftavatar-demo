import React from 'react';
import cx from 'classnames';
import { Modal } from 'components/common/modal/Modal';
import { Button } from 'components/common/buttons/Button/Button';
import { controller } from 'controllers/RootController';
import { observer } from 'mobx-react-lite';
import { EProviders, EWalletName } from 'enum/web3';
import { web3Controller } from 'controllers/Web3Controller';
import style from 'components/modals/walletSelection/WalletSelectionModal.module.scss';
import { langService } from 'services/LangService';
import MEWWallet from 'static/icons/Wallets/MEWWallet.svg';
import Portis from 'static/icons/Wallets/Portis.svg';
import Fortmatic from 'static/icons/Wallets/Fortmatic.svg';
import Torus from 'static/icons/Wallets/Torus.svg';
import MathWallet from 'static/icons/Wallets/MathWallet.svg';
import Metamask from 'static/icons/Wallets/Metamask.svg';
import Coinbase from 'static/icons/Wallets/Coinbase.svg';
import { isMobileOrTablet, isMobileWidth } from 'utils/responsive';

export const WalletSelectionModal: React.FC = observer(() => {
	const { isOpenedWalletSelectionModal, closeWalletSelectionModal, appSettings } = controller;
	const { selectProvider } = web3Controller;

	let wallets: any[] = [];
	if (!isMobileOrTablet()) {
		wallets = [
			{
				onClick: () => selectProvider(EProviders.Common, EWalletName.Metamask),
				icon: Metamask,
				iconAlt: 'Metamask icon',
				text: EWalletName.Metamask,
			},
			{
				onClick: () => selectProvider(EProviders.MEWConnect, EWalletName.MEWWallet),
				icon: MEWWallet,
				iconAlt: 'MEWWallet icon',
				text: EWalletName.MEWWallet,
			},
			{
				onClick: () => selectProvider(EProviders.Portis, EWalletName.Portis),
				icon: Portis,
				iconAlt: 'Portis icon',
				text: EWalletName.Portis,
			},
			{
				onClick: () => selectProvider(EProviders.Fortmatic, EWalletName.Fortmatic),
				icon: Fortmatic,
				iconAlt: 'Fortmatic icon',
				text: EWalletName.Fortmatic,
			},
			{
				onClick: () => selectProvider(EProviders.Torus, EWalletName.Torus),
				icon: Torus,
				iconAlt: 'Torus icon',
				text: EWalletName.Torus,
			},
			{
				onClick: () => selectProvider(EProviders.Common, EWalletName.MathWallet),
				icon: MathWallet,
				iconAlt: 'MathWallet icon',
				text: EWalletName.MathWallet,
			},
		];
	} else {
		wallets = [
			{
				onClick: () => selectProvider(EProviders.Fortmatic, EWalletName.Fortmatic),
				icon: Fortmatic,
				iconAlt: 'Fortmatic icon',
				text: EWalletName.Fortmatic,
			},
			{
				onClick: () => selectProvider(EProviders.Torus, EWalletName.Torus),
				icon: Torus,
				iconAlt: 'Torus icon',
				text: EWalletName.Torus,
			},
		];
	}

	return (
		<Modal
			header={{
				type: 'text',
				content: langService.getTranslationByPath('common', 'authorization'),
			}}
			isOpened={isOpenedWalletSelectionModal}
			onCancel={closeWalletSelectionModal}
		>
			<p className={cx('body-medium-font', 'moon-font-color', style.description)}>
				{langService.getTranslationByPath('authorization', 'chooseMethod')}
			</p>
			<div>
				{isMobileOrTablet() && (
					<a
						className={style.coinbaseLink}
						href={appSettings ? appSettings?.coinbase?.link : ''}
					>
						<Button
							buttonType="transparent"
							classNames={[style.button]}
							heightToWidth="xthin"
							height={48}
							widht={isMobileWidth() ? 328 : 350}
						>
							<img className={style.buttonIcon} src={Coinbase} alt="Coinbase icon" />
							{EWalletName.Coinbase}
						</Button>
					</a>
				)}
				{
					wallets.map((wallet) => (
						<Button
							buttonType="transparent"
							classNames={[style.button]}
							onClick={wallet.onClick}
							heightToWidth="xthin"
							height={48}
							widht={isMobileWidth() ? 328 : 350}
						>
							<img className={style.buttonIcon} src={wallet.icon} alt={wallet.iconAlt} />
							{wallet.text}
						</Button>
					))
				}
			</div>
		</Modal>
	);
});
