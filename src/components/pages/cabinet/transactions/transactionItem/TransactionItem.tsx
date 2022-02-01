import React from 'react';
import cx from 'classnames';

import { ITransaction } from 'interfaces/Transaction';
import { Button } from 'components/common/buttons/Button/Button';
import styles from 'components/pages/cabinet/transactions/transactionItem/TransactionItem.module.scss';
import { formatDate } from 'utils/formatDate';
import { langService } from 'services/LangService';
import { getEtherscanUrl } from 'utils/url';
import avatarDedault from 'static/icons/AvatarIcon.svg';

interface TransactionItemProps {
	transaction: ITransaction;
}
export const TransactionItem: React.FC<TransactionItemProps> = ({ transaction }) => {
	return (
		<div className={styles['transaction']}>
			<div className={styles['transaction__status']}>
				<img
					className={styles['transaction__status__icon']}
					src={avatarDedault}
					alt="transaction icon"
				/>
			</div>
			<div className={styles['transaction__content']}>
				<div className={styles['transaction__content-desc']}>
					<p
						className={cx(
							styles['transaction__content-text'],
							'body-medium-font',
							'primary-font-color'
						)}
					>
						You have bought one avatar,{' '}
						<span className={styles.underline}>Novatar: 100.</span> His profession is a
						doctor!
					</p>
					<p className="body-font-12">
						{
							// TODO: придумать где выполнять операции с датами
							formatDate(transaction.date * 1000)
						}
					</p>
				</div>
				<a
					className={styles['transaction__button']}
					href={getEtherscanUrl(transaction.txHash)}
					target="_blank"
					rel="noreferrer"
				>
					<Button size="medium" buttonType={'transparent'} widht={152} height={48}>
						{langService.getTranslationByPath('transaction', 'viewDetails')}
					</Button>
				</a>
			</div>
		</div>
	);
};
