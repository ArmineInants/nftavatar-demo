import React, { ReactNode } from 'react';
import cx from 'classnames';
import styles from 'components/common/PageTitle/PageTitle.module.scss';

interface IPageTitleProps {
	title: ReactNode;
	subtitle?: ReactNode;
}

export const PageTitle: React.FC<IPageTitleProps> = ({ title, subtitle }) => {
	return (
		<div className={styles.wrapper}>
			<h1 className={cx(styles.title, 'headline-small-font', 'primary-font-color')}>
				{title}
			</h1>
			{subtitle && (
				<p className={cx(styles.subtitle, 'body-semi-large-font', 'moon-font-color')}>
					{subtitle}
				</p>
			)}
		</div>
	);
};
