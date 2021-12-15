import React from 'react';
import cx from 'classnames';

import styles from 'components/pages/main/MainPreSale/VerifiedAddress/components/SmartContractContainer/SmartContractContainer.module.scss';

import { GradientText } from 'components/common/GradientText/GradientText';
import { ReactComponent as EtherscanLogo } from 'components/pages/main/MainPreSale/VerifiedAddress/components/images/EtherscanLogo.svg';
import { ReactComponent as ArrowLink } from 'components/pages/main/MainPreSale/VerifiedAddress/components/images/ArrowLink.svg';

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
			<div className={styles.title}>
				<span className={cx('ravine-font-color', 'headline-micro-font')}>{name}</span>
				<EtherscanLogo />
			</div>
			<div className={cx(styles.address, 'body-micro-font')}>
				<GradientText>{address}</GradientText>
				<ArrowLink />
			</div>
		</a>
	);
};
