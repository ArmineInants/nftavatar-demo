import React, { useState } from 'react';
import cx from 'classnames';

import { ReactComponent as AccordionArrowIcon } from 'static/icons/AccordionArrow.svg';
import styles from 'components/common/Accordion/AccordionItem/AccordionItem.module.scss';

interface AccordionItemProps {
	title: string;
	content: string | JSX.Element;
}

export const AccordionItem: React.FC<AccordionItemProps> = ({ title, content }) => {
	const [isOpened, setIsOpened] = useState(false);

	return (
		<li
			className={cx(styles['accordion-item'], isOpened && styles['accordion-item--opened'])}
			onClick={() => setIsOpened((prev) => !prev)}
		>
			<div className={styles['accordion-item__header']}>
				<h3
					className={cx(
						styles['accordion-item__header-title'],
						'headline-semi-micro-font',
						'primary-font-color'
					)}
				>
					{title}
				</h3>
				<span className={styles['accordion-item__header-icon']}>
					<AccordionArrowIcon />
				</span>
			</div>
			<div className={styles['accordion-item__content']}>
				<div className={styles['accordion-item__content-inner']}>
					<div className={cx(styles['accordion-item__content-text'], 'body-medium-font')}>
						{content}
					</div>
				</div>
			</div>
		</li>
	);
};
