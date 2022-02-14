import React from 'react';
import cx from 'classnames';

import styles from 'components/pages/main/MainPreSale/VerifiedAddress/components/SmartContractContainer/SmartContractContainer.module.scss';

// import { ReactComponent as EtherscanLogo } from 'components/pages/main/MainPreSale/VerifiedAddress/components/images/EtherscanLogo.svg';
import { ReactComponent as ArrowLink } from 'components/pages/main/MainPreSale/VerifiedAddress/components/images/ArrowLink.svg';
// import { isMobileOrTabletWidth } from 'utils/responsive';

interface ISmartContractContainer {
	name: string;
	address: string;
}

export const SmartContractContainer: React.FC<ISmartContractContainer> = ({ name, address }) => {
	const CONTRACT_LINK = 'https://etherscan.io/address/' + address;

	return (
		<a
			className={styles.contractWrapper}
			href={CONTRACT_LINK}
			target={'_blank'}
			rel="noreferrer"
		>
			{/* <EtherscanLogo className={styles.logo} /> */}
			<div className={styles.title}>
				<span className={styles.name}>{name}</span>
			</div>
			<div className={cx(styles.address, 'body-font-18')}>
				<span className={'hidden-tablet'}>{address}</span>
				<span className={'show-tablet'}>
					{address
						? `${address.substring(0, 9)}...${address.substring(
								address.length - 6,
								address.length
						  )}`
						: ''}
				</span>
				<ArrowLink />
			</div>
		</a>
	);
};
