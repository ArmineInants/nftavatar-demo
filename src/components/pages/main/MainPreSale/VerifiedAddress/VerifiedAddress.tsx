import React from 'react';
import cx from 'classnames';

import styles from 'components/pages/main/MainPreSale/VerifiedAddress/VerifiedAddress.module.scss';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { SmartContractContainer } from 'components/pages/main/MainPreSale/VerifiedAddress/components/SmartContractContainer/SmartContractContainer';

import { CONTRACT_ADDRESSES } from 'constants/constants';

export const VerifiedAddress: React.FC = () => {
	return (
		<section className={styles.section}>
			<h1 className={cx(styles.title, 'headline-semi-large-font')}>
				<span className={'blueText'}>VERIFIED</span> SMART <br /> CONTRACT Addresses
			</h1>
			<ConstrainedBox>
				<div className={styles.wrapper}>
					<div className={styles.contractsWrapper}>
						{CONTRACT_ADDRESSES.map(([name, address], index) => (
							<SmartContractContainer name={name} address={address} key={index} />
						))}
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
};
