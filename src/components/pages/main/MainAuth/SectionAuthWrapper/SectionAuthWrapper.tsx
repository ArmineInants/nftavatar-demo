import React from 'react';
import cx from 'classnames';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import styles from 'components/pages/main/MainAuth/SectionAuthWrapper/SectionAuthWrapper.module.scss';

interface SectionAuthWrapperProps {
	wrapperClass?: string;
}

export const SectionAuthWrapper: React.FC<SectionAuthWrapperProps> = ({
	wrapperClass,
	children,
}) => {
	return (
		<div className={styles['section']}>
			<ConstrainedBox>
				<div className={cx(wrapperClass)}>{children}</div>
			</ConstrainedBox>
		</div>
	);
};
