import React from 'react';
import { observer } from 'mobx-react-lite';
import cx from 'classnames';
import { controller } from 'controllers/RootController';
import { Modal } from 'components/common/modal/Modal';
import { Button } from 'components/common/buttons/Button/Button';
import style from 'components/modals/metamaskInstructions/ModalMetamaskInstructions.module.scss';
import { isMobileOrTablet, isMobileWidth } from 'utils/responsive';
import { browserType, getLinkForMathWalletInstall, getLinkForMetaMaskInstall } from 'utils/browser';
import { EBrowser } from 'enum/browser';
import { langService } from 'services/LangService';
import { web3Controller } from 'controllers/Web3Controller';
import { EWalletName } from 'enum/web3';

export const ModalMetamaskInstructions: React.FC = observer(() => {
	const { appSettings } = controller;
	const { selectedWalletName } = web3Controller;
	const { isMetamaskInstructionsOpened, closeMetaMaskInstructions, metamaskInstalled } =
		controller.registration;

	const buttonWidth = isMobileWidth() ? 328 : 350;

	return (
		<Modal
			header={{
				type: 'text',
				content: isMobileOrTablet()
					? langService.getTranslationByPath('auth', 'playWithCoinbase')
					: langService.getTranslationByPath('auth', 'wannaPlay'),
			}}
			isSubmitEnabled={true}
			isOpened={isMetamaskInstructionsOpened}
			onCancel={closeMetaMaskInstructions}
			showSubmitButton={false}
			showCancelButton={false}
			description={
				isMobileOrTablet()
					? langService.getTranslationByPath('auth', 'coinbaseDescription')
					: selectedWalletName === EWalletName.MathWallet
					? langService.getTranslationByPath('auth', 'mathwalletDescription')
					: langService.getTranslationByPath('auth', 'metamaskDescription')
			}
		>
			<div className={style.instruction}>
				<p className={cx(style.instruction__alert)}>
					Please, make sure the ethereum network is connected
				</p>
				{!isMobileOrTablet() && (
					<a
						href={
							selectedWalletName === EWalletName.MathWallet
								? getLinkForMathWalletInstall()
								: getLinkForMetaMaskInstall()
						}
						target={'_blank'}
						rel="noreferrer"
					>
						<Button
							classNames={[style.instruction__button]}
							width={buttonWidth}
							heightToWidth="xthin"
						>
							{browserType() === EBrowser.Firefox &&
							selectedWalletName !== EWalletName.MathWallet
								? langService.getTranslationByPath('auth', 'getFromFirefoxStore')
								: langService.getTranslationByPath('auth', 'getFromChromeStore')}
						</Button>
					</a>
				)}
				{isMobileOrTablet() ? (
					<a href={appSettings ? appSettings?.coinbase?.link : ''}>
						<Button
							width={buttonWidth}
							heightToWidth="xthin"
							classNames={[
								style.instruction__button,
								style['instruction__button--last'],
							]}
						>
							{langService.getTranslationByPath('auth', 'openWithCoinbase')}
						</Button>
					</a>
				) : (
					<Button
						onClick={metamaskInstalled}
						buttonType="transparent"
						width={buttonWidth}
						heightToWidth="xthin"
						classNames={[style.instruction__button, style['instruction__button--last']]}
					>
						{langService.getTranslationByPath('auth', 'installationDone')}
					</Button>
				)}
			</div>
		</Modal>
	);
});
