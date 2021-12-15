import React from 'react';
import { observer } from 'mobx-react-lite';
import cx from 'classnames';
import { Modal } from 'components/common/modal/Modal';
import { controller } from 'controllers/RootController';
import style from 'components/modals/withdrawalBalance/ModalWithdrawalBalance.module.scss';
import { ThreeLinesIcon } from 'components/common/icons/ThreeLinesIcon';
import { Button } from 'components/common/buttons/Button/Button';
import { langService } from 'services/LangService';

export const ModalWithdrawalBalance: React.FC = observer(() => {
	const { convertEthToDollars } = controller;
	const { balance } = controller.currentUser;
	const { isOpenedModal, closeWithdrawalModal, withdrawalBalance } = controller.withdrawal;
	const { isPossibleTransfer } = controller.withdrawal.form;

	if (balance.currentEth === null || balance.withdrawGasFee === null) return null;

	const totalEth = balance.currentEth - balance.withdrawGasFee;
	const totalDollars = +(
		convertEthToDollars(String(balance.currentEth)) -
		convertEthToDollars(String(balance.withdrawGasFee))
	).toFixed(2);

	return (
		<Modal
			header={{
				type: 'text',
				content: langService.getTranslationByPath('withdrawMoney', 'header'),
			}}
			isOpened={isOpenedModal}
			onCancel={closeWithdrawalModal}
			isSubmitEnabled={isPossibleTransfer}
			showSubmitButton={false}
			showCancelButton={false}
			maxWidth={'464px'}
			contentClassNames={[style.modalContent]}
			isRemovedBottomPadding
		>
			<div className={style.withdrawalBalance}>
				<div className={style.withdrawalBalance__body}>
					<span className={cx('body-medium-font', 'moon-font-color')}>
						{langService.getTranslationByPath('withdrawMoney', 'description')}
					</span>
					<div className={style.withdrawalBalance__amount}>
						<ThreeLinesIcon className={style.withdrawalBalance__amount__icon} />
						<h4 className={style.withdrawalBalance__amount__eth}>
							{Number(balance.currentEth).toFixed(6)} ETH
						</h4>
						<span
							className={cx(
								'body-medium-fon',
								'moon-font-color',
								style.withdrawalBalance__amount__dollars
							)}
						>
							${convertEthToDollars(String(balance.currentEth)).toFixed(2)}
						</span>
					</div>
					<div className={style.withdrawalBalance__counting}>
						<div className={style.withdrawalBalance__counting__result}>
							<span className={style.withdrawalBalance__counting__result__title}>
								{langService.getTranslationByPath('common', 'gasFee')}
							</span>
							<div>
								<div className={style.withdrawalBalance__counting__result__eth}>
									<ThreeLinesIcon
										className={
											style.withdrawalBalance__counting__result__eth__icon
										}
									/>
									<h4
										className={cx(
											'body-large-font',
											style.withdrawalBalance__counting__result__eth__cost
										)}
									>
										{balance.withdrawGasFee.toFixed(6)} ETH
									</h4>
								</div>
								<span
									className={cx(
										'body-medium-fon',
										'moon-font-color',
										style.withdrawalBalance__counting__result__dollars
									)}
								>
									$
									{convertEthToDollars(String(balance.withdrawGasFee)).toFixed(2)}
								</span>
							</div>
						</div>
						<div className={style.line} />
						<div className={style.withdrawalBalance__counting__result}>
							<span className={style.withdrawalBalance__counting__result__title}>
								{langService.getTranslationByPath('common', 'total')}
							</span>
							<div>
								<div className={style.withdrawalBalance__counting__result__eth}>
									<ThreeLinesIcon
										className={
											style.withdrawalBalance__counting__result__eth__icon
										}
									/>
									<h4
										className={cx(
											'body-large-font',
											style.withdrawalBalance__counting__result__eth__cost,
											!isPossibleTransfer &&
												style[
													'withdrawalBalance__counting__result__eth__cost--impossibleTransfer'
												]
										)}
									>
										{totalEth.toFixed(6)} ETH
									</h4>
								</div>
								<span
									className={cx(
										'body-medium-fon',
										'moon-font-color',
										style.withdrawalBalance__counting__result__dollars
									)}
								>
									${totalDollars}
								</span>
							</div>
						</div>
					</div>
					<div className={style.withdrawalBalance__messageWrapper}>
						<span
							className={cx(
								style.withdrawalBalance__message,
								'lion-font-color',
								'body-small-font'
							)}
						>
							{!isPossibleTransfer &&
								langService.getTranslationByPath(
									'withdrawMoney',
									'commissionError'
								)}
						</span>
					</div>
				</div>
				<div className={style.withdrawalBalance__buttons}>
					<Button
						onClick={closeWithdrawalModal}
						size="medium"
						fontSize="small"
						buttonType="default"
					>
						{langService.getTranslationByPath('common', 'cancel')}
					</Button>
					<Button
						classNames={[style.withdrawalBalance__buttons__confirm]}
						onClick={() => {
							closeWithdrawalModal();
							withdrawalBalance();
						}}
						size="medium"
						fontSize="small"
						buttonType="void"
						disabled={!isPossibleTransfer}
					>
						{langService.getTranslationByPath('common', 'confirm')}
					</Button>
				</div>
			</div>
		</Modal>
	);
});
