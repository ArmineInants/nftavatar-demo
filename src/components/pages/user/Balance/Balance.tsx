import React from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';

import style from 'components/pages/user/Balance/Balance.module.scss';

import TreeLines from 'static/icons/Header/ThreeLines.svg';

import { Button } from 'components/common/buttons/Button/Button';
import { Loader } from 'components/common/Loader/Loader';

import { controller } from 'controllers/RootController';

import { EAsyncState } from 'enum/async';

import { langService } from 'services/LangService';

export const Balance: React.FC = observer(() => {
	const { openWithdrawalModal, withdrawBalanceState, getBalanceState } = controller.withdrawal;
	const { balance, isBlocked } = controller.currentUser;
	const { convertEthToDollars } = controller;

	if (balance.currentEth === null) return null;

	const isEmptyBalance = balance.currentEth <= 0;

	return (
		<div className={style.balance} id={'user_profile_balance'}>
			<div>
				<h6 className={cx('moon-font-color', 'body-small-font', style.balance__title)}>
					{langService.getTranslationByPath('withdrawMoney', 'userBalance')}
				</h6>
				<div>
					<img src={TreeLines} alt="three lines" />
					<span
						className={cx(
							'body-large-font',
							'primary-font-color',
							style.balance__currentBalance
						)}
					>
						{Number(balance.currentEth).toFixed(6)} ETH
					</span>
					{!isEmptyBalance && convertEthToDollars(String(balance.currentEth)) > 0 && (
						<span className="moon-font-color body-small-font">
							${convertEthToDollars(String(balance.currentEth)).toFixed(2)}
						</span>
					)}
				</div>
			</div>
			{!isEmptyBalance && (
				<div className={style.balance__buttonWrapper}>
					{withdrawBalanceState === EAsyncState.PENDING ? (
						<div className={style.balance__pendingWrapper}>
							<Loader size={14} />
							<span
								className={cx(
									'moon-font-color',
									'body-small-font',
									style.balance__pending
								)}
							>
								{langService.getTranslationByPath('common', 'pending')}
							</span>
						</div>
					) : (
						<Button
							classNames={[style.balance__withdrawalButton]}
							onClick={openWithdrawalModal}
							size="medium"
							fontSize="small"
							buttonType="void"
							disabled={getBalanceState === EAsyncState.PENDING || isBlocked}
						>
							{langService.getTranslationByPath('withdrawMoney', 'header')}
						</Button>
					)}
				</div>
			)}
		</div>
	);
});
