import React from 'react';
import cx from 'classnames';

import { ITransaction } from 'interfaces/Transaction';
import { Button } from 'components/common/buttons/Button/Button';
import styles from 'components/pages/cabinet/transactions/transactionItem/TransactionItem.module.scss';
import { formatDate } from 'utils/formatDate';
import { langService } from 'services/LangService';
import { getEtherscanUrl } from 'utils/url';
import avatarDedault from 'static/icons/AvatarIcon.svg';
import etherScanLogo from 'static/images/etherscan-logo.png';

interface TransactionItemProps {
	transaction: ITransaction;
}
export const TransactionItem: React.FC<TransactionItemProps> = ({ transaction }) => {
	const isReserved = transaction.objectName === 'AvatarMarket.AvatarPresold';
	return (
		<div className={styles['transaction']}>
			<div className={styles['transaction__status']}>
				<img
					className={styles['transaction__status__icon']}
					src={isReserved ? etherScanLogo : avatarDedault}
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
						{!isReserved ? (
							transaction.objectName
						) : (transaction.isReservedForAnotherUser ? (
							<>
								Congratulations! You have reserved a{' '}
								<span className={styles.underline}>Novatar</span>{' '} for{' '}
								{JSON.parse(transaction.data).to} wallet!
							</>
						) : transaction.isReservedByAnotherUser ? (
							<>
								Congratulations! {JSON.parse(transaction.data).buyer} wallet reserved a
								{' '}<span className={styles.underline}>Novatar</span>{' '} for you!
							</>
						):
							(
							<>
								You have secured your spot for further minting of your{' '}
								<span className={styles.underline}>Novatar!</span> You will have a
								chance to mint your{' '}
								<span className={styles.underline}>Novatar</span> free of charge and
								with your preferred gas price later on.
							</>
						))}
					</p>
					<p className="body-font-12">
						{
							// TODO: придумать где выполнять операции с датами
							formatDate(+transaction.blockTimestamp * 1000, 'MMMM dd YYY, h:mm aaa')
						}
					</p>
				</div>
				<a
					className={styles['transaction__button']}
					href={getEtherscanUrl(transaction.tnxHash)}
					target="_blank"
					rel="noreferrer"
				>
					<Button size="medium" buttonType={'transparent'} width={152} height={48}>
						{langService.getTranslationByPath('transaction', 'viewDetails')}
					</Button>
				</a>
			</div>
		</div>
	);
};
