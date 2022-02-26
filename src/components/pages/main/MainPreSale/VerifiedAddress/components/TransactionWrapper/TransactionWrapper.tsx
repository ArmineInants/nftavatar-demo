import React from 'react';
import styles from 'components/pages/main/MainPreSale/VerifiedAddress/components/TransactionWrapper/TransactionWrapper.module.scss';
import cx from 'classnames';
import { ReactComponent as ArrowLink } from 'components/pages/main/MainPreSale/VerifiedAddress/components/images/ArrowLink.svg';

interface ITransactionWrapperProps {
	hash: string;
}

export const TransactionWrapper: React.FC<ITransactionWrapperProps> = ({ hash }) => {
	return (
		<div className={styles.address}>
			<span className={cx(styles.hash, 'accentText', 'hidden-tablet')}>{hash}</span>
			<span className={cx(styles.hash, 'accentText', 'show-tablet', 'hidden-mobile')}>
				{hash
					? `${hash.substring(0, 18)}...${hash.substring(hash.length - 15, hash.length)}`
					: ''}
			</span>
			<span className={cx(styles.hash, 'accentText', 'show-mobile')}>
				{hash
					? `${hash.substring(0, 13)}...${hash.substring(hash.length - 9, hash.length)}`
					: ''}
			</span>

			<ArrowLink />
		</div>
	);
};
