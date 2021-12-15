import React from 'react';
import { observer } from 'mobx-react-lite';
import cx from 'classnames';
import { controller } from 'controllers/RootController';
import { Modal } from 'components/common/modal/Modal';
import { Button } from 'components/common/buttons/Button/Button';
import ThreeDragons from 'static/images/ThreeDragons.png';
import style from 'components/modals/metamaskInstructions/ModalMetamaskInstructions.module.scss';
import { isMobileOrTablet } from 'utils/responsive';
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

	return (
		<Modal
			header={{
				type: 'image',
				content: ThreeDragons,
			}}
			isSubmitEnabled={true}
			isOpened={isMetamaskInstructionsOpened}
			onCancel={closeMetaMaskInstructions}
			showSubmitButton={false}
			showCancelButton={false}
		>
			<div className={style.instruction}>
				<h4
					className={cx(
						'accent-font-color',
						'headline-semi-small-font',
						style.instruction__title
					)}
				>
					{isMobileOrTablet()
						? langService.getTranslationByPath('auth', 'playWithCoinbase')
						: langService.getTranslationByPath('auth', 'wannaPlay')}
				</h4>
				<p
					className={cx(
						'moon-font-color',
						'body-medium-font',
						style.instruction__description
					)}
				>
					{isMobileOrTablet()
						? langService.getTranslationByPath('auth', 'coinbaseDescription')
						: selectedWalletName === EWalletName.MathWallet
						? langService.getTranslationByPath('auth', 'mathwalletDescription')
						: langService.getTranslationByPath('auth', 'metamaskDescription')}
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
							buttonType="void"
							size="medium"
							fullWidth
							icon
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
							classNames={[style.instruction__doneButton]}
							buttonType="default"
							size="medium"
							elevation={false}
							fullWidth
						>
							{langService.getTranslationByPath('auth', 'openWithCoinbase')}
						</Button>
					</a>
				) : (
					<Button
						onClick={metamaskInstalled}
						classNames={[style.instruction__doneButton]}
						buttonType="default"
						size="medium"
						elevation={false}
						fullWidth
					>
						{langService.getTranslationByPath('auth', 'installationDone')}
					</Button>
				)}
			</div>
		</Modal>
	);
});
