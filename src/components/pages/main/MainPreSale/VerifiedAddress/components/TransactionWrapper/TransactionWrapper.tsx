import React from 'react';
import styles from 'components/pages/main/MainPreSale/VerifiedAddress/components/TransactionWrapper/TransactionWrapper.module.scss';
import cx from 'classnames';

interface ITransactionWrapperProps {
	hash: string;
}

export const TransactionWrapper: React.FC<ITransactionWrapperProps> = ({ hash }) => {
	return (
		<div className={styles.address}>
			<span className={cx(styles.hash, 'overflow-ellipsis', 'accentText')}>
				{hash || 'sdgsdgfdsdrfgzgsedgsD'}
			</span>
		</div>
	);
};
