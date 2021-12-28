import React from 'react';
import { Link } from 'react-router-dom';
import cx from 'classnames';

import styles from 'components/common/Breadcrumbs/Breadcrumbs.module.scss';

interface BreadcrumbsProps {
	crumbs: Crumb[];
}

export type Crumb = {
	text: string;
	link?: string;
};

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ crumbs }) => {
	return (
		<ul className={cx(styles.breadcrumbs, crumbs.length >= 4 && styles.breadcrumbs_wrap)}>
			{crumbs.map((crumb, index) => (
				<li key={index} className={styles.breadcrumbs__item}>
					{index !== 0 && <div className={styles.breadcrumbs__dash}>/</div>}
					{crumb.link ? (
						<Link to={crumb.link}>
							<span className={styles.breadcrumbs__crumb}>{crumb.text}</span>
						</Link>
					) : (
						<span
							className={cx(
								styles.breadcrumbs__crumb,
								styles['breadcrumbs__crumb--not-link'],
								'overflow-ellipsis'
							)}
						>
							{crumb.text}
						</span>
					)}
				</li>
			))}
		</ul>
	);
};
