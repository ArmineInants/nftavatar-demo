import React from 'react';

import { ContentLayout, ContentLayoutProps } from 'components/layout/contentLayout/ContentLayout';
import styles from 'components/pages/static/StaticLayout/StaticLayout.module.scss';

export const StaticLayout: React.FC<ContentLayoutProps> = ({ children, ...props }) => {
	return (
		<ContentLayout sectionClass={styles.staticSection} {...props}>
			{children}
		</ContentLayout>
	);
};
