import React from 'react';
import cx from 'classnames';

import { ITransaction } from 'interfaces/Transaction';
import { Button } from 'components/common/buttons/Button/Button';
import styles from 'components/pages/cabinet/transactions/transactionItem/TransactionItem.module.scss';
import { formatTransactionText } from 'utils/formatTransactionText';
import { formatDate } from 'utils/formatDate';
import { translationGetSource } from 'utils/translationGetSource';
import { ELang } from 'enum/lang';
import { langService } from 'services/LangService';
import { transactionIcons } from 'constants/transactions';
import { getEtherscanUrl } from 'utils/url';
import { ETransactionType } from 'enum/TransactionType';
import { get } from 'lodash';

interface TransactionItemProps {
	transaction: ITransaction;
}

const getTransactionDescription = (transaction: ITransaction): any => {
	// TODO: Убрать хак для EggPresold
	if (
		transaction.type === ETransactionType.EggPresold &&
		get(transaction, ['params', '0', 'count'], null) === 1
	) {
		return langService.getTranslationByPath('transaction', 'type', 'eggPresaleOne');
	}
	return formatTransactionText(
		translationGetSource(ELang.en, 'transaction', 'type', transaction.type as any),
		transaction.params
	).map((item, id) => <React.Fragment key={id} children={item} />);
};

export const TransactionItem: React.FC<TransactionItemProps> = ({ transaction }) => {
	return (
		<div className={styles['transaction']}>
			<div className={styles['transaction__status']}>
				<img
					className={styles['transaction__status__icon']}
					src={transactionIcons[transaction.type]}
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
						{getTransactionDescription(transaction)}
					</p>
					<p className="body-micro-font moon-font-color">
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
					<Button size="medium" icon>
						{langService.getTranslationByPath('transaction', 'viewDetails')}
					</Button>
				</a>
			</div>
		</div>
	);
};
