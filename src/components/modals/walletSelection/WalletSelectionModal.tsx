import React from 'react';
import cx from 'classnames';
import { Modal } from 'components/common/modal/Modal';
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
import { isMobileOrTablet } from 'utils/responsive';

export const WalletSelectionModal: React.FC = observer(() => {
	const { isOpenedWalletSelectionModal, closeWalletSelectionModal, appSettings } = controller;
	const { selectProvider } = web3Controller;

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
			{!isMobileOrTablet() ? (
				<div>
					<button
						className={cx(style.button, 'button-small-font')}
						onClick={() => selectProvider(EProviders.Common, EWalletName.Metamask)}
					>
						<img src={Metamask} alt="Metamask icon" />
						{EWalletName.Metamask}
					</button>
					<button
						className={cx(style.button, 'button-small-font')}
						onClick={() => selectProvider(EProviders.MEWConnect, EWalletName.MEWWallet)}
					>
						<img src={MEWWallet} alt="MEWWallet icon" />
						{EWalletName.MEWWallet}
					</button>
					<button
						className={cx(style.button, 'button-small-font')}
						onClick={() => selectProvider(EProviders.Portis, EWalletName.Portis)}
					>
						<img src={Portis} alt="Portis icon" />
						{EWalletName.Portis}
					</button>
					<button
						className={cx(style.button, 'button-small-font')}
						onClick={() => selectProvider(EProviders.Fortmatic, EWalletName.Fortmatic)}
					>
						<img src={Fortmatic} alt="Fortmatic icon" />
						{EWalletName.Fortmatic}
					</button>
					<button
						className={cx(style.button, 'button-small-font')}
						onClick={() => selectProvider(EProviders.Torus, EWalletName.Torus)}
					>
						<img src={Torus} alt="Torus icon" />
						{EWalletName.Torus}
					</button>
					<button
						className={cx(style.button, 'button-small-font')}
						onClick={() => selectProvider(EProviders.Common, EWalletName.MathWallet)}
					>
						<img src={MathWallet} alt="MathWallet icon" />
						{EWalletName.MathWallet}
					</button>
				</div>
			) : (
				<div>
					<a
						className={style.coinbaseLink}
						href={appSettings ? appSettings?.coinbase?.link : ''}
					>
						<button className={cx(style.button, 'button-small-font')}>
							<img src={Coinbase} alt="Coinbase icon" />
							{EWalletName.Coinbase}
						</button>
					</a>
					<button
						className={cx(style.button, 'button-small-font')}
						onClick={() => selectProvider(EProviders.Fortmatic, EWalletName.Fortmatic)}
					>
						<img src={Fortmatic} alt="Fortmatic icon" />
						{EWalletName.Fortmatic}
					</button>
					<button
						className={cx(style.button, 'button-small-font')}
						onClick={() => selectProvider(EProviders.Torus, EWalletName.Torus)}
					>
						<img src={Torus} alt="Torus icon" />
						{EWalletName.Torus}
					</button>
				</div>
			)}
		</Modal>
	);
});
