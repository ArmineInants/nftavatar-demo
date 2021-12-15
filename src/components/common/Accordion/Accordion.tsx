import React from 'react';
import cx from 'classnames';

import styles from 'components/common/Accordion/Accordion.module.scss';

interface AccordionProps {
	wrapperClass?: boolean;
}

export const Accordion: React.FC<AccordionProps> = ({ wrapperClass, children }) => {
	return (
		<div className={cx(wrapperClass)}>
			<ul className={styles['accordion']}>{children}</ul>
		</div>
	);
};
