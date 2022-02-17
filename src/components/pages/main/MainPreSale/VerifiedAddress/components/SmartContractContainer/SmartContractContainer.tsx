import React from 'react';
import cx from 'classnames';

import styles from 'components/pages/main/MainPreSale/VerifiedAddress/components/SmartContractContainer/SmartContractContainer.module.scss';

// import { ReactComponent as EtherscanLogo } from 'components/pages/main/MainPreSale/VerifiedAddress/components/images/EtherscanLogo.svg';
import { ReactComponent as ArrowLink } from 'components/pages/main/MainPreSale/VerifiedAddress/components/images/ArrowLink.svg';
// import { isMobileOrTabletWidth } from 'utils/responsive';
import BG from '../images/Box-left-min.png';
import BGTablet from '../images/Box-left-tablet-min.png';
import BGMob from '../images/Box-left-mobile-min.png';
import BGRight from '../images/Box-right-min.png';
import BGRightTablet from '../images/Box-right-tablet-min.png';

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
			<picture className={cx(styles.backgroundPicture, styles.pictureLeft)}>
				<source srcSet={BGMob} media="(max-width: 767px)" />
				<source srcSet={BGTablet} media="(max-width: 1279px)" />
				<img src={BG} alt={'Meta Identity'} loading="lazy" />
			</picture>
			<picture className={cx(styles.backgroundPicture, styles.pictureRight)}>
				<source srcSet={BGMob} media="(max-width: 767px)" />
				<source srcSet={BGRightTablet} media="(max-width: 1279px)" />
				<img src={BGRight} alt={'Meta Identity'} loading="lazy" />
			</picture>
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
