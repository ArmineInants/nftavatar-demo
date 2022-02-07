import React from 'react';
import cx from 'classnames';

import { Breadcrumbs, Crumb } from 'components/common/Breadcrumbs/Breadcrumbs';
import styles from 'components/layout/contentLayout/ContentLayout.module.scss';

export interface ContentLayoutProps {
	title?: string | React.ReactNode;
	breadcrumbs?: Crumb[];
	sectionClass?: string;
	wrapperClass?: string;
	breadcrumbsClass?: string;
	titleClass?: string;
	isBreadcrumbsVisible?: boolean;
}

export const ContentLayout: React.FC<ContentLayoutProps> = ({
	title,
	breadcrumbs,
	sectionClass,
	wrapperClass,
	breadcrumbsClass,
	titleClass,
	isBreadcrumbsVisible = true,
	children,
}) => {
	return (
		<section className={cx(styles.section, sectionClass)}>
			{breadcrumbs && isBreadcrumbsVisible && (
				<div className={cx(styles.breadcrumbs, breadcrumbsClass)}>
					<Breadcrumbs crumbs={breadcrumbs} />
				</div>
			)}

			{title && (
				<h1
					className={cx(
						styles.title,
						'headline-small-font',
						'primary-font-color',
						titleClass
					)}
				>
					{title}
				</h1>
			)}

			<article className={cx(wrapperClass)}>{children}</article>
		</section>
	);
};
