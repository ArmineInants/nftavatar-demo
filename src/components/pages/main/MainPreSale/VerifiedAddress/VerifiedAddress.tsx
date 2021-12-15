import React from 'react';
import cx from 'classnames';

import styles from 'components/pages/main/MainPreSale/VerifiedAddress/VerifiedAddress.module.scss';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { SmartContractContainer } from 'components/pages/main/MainPreSale/VerifiedAddress/components/SmartContractContainer/SmartContractContainer';

import outlineSvg from 'static/icons/MainPage/preSaleVerifiedAddress/outline.svg';

import { langService } from 'services/LangService';

import { CONTRACT_ADDRESSES } from 'constants/constants';

export const VerifiedAddress: React.FC = () => {
	return (
		<section className={styles.section}>
			<ConstrainedBox>
				<div className={styles.wrapper}>
					<h1 className={cx(styles.title, 'ravine-font-color')}>
						{langService.getTranslationByPath(
							'preSale',
							'MainPage',
							'VerifiedAddress',
							'title'
						)}
						<img src={outlineSvg} alt={''} className={styles.outline} />
					</h1>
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
