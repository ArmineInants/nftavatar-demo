import React from 'react';
import cx from 'classnames';

import { Button } from 'components/common/buttons/Button/Button';
import styles from 'components/pages/notFound/NotFound.module.scss';
import avatar404 from './avatar404.svg';

export const NotFound: React.FC = () => {
	return (
		<div className={styles.pageNotFound}>
			<img
				src={avatar404}
				alt="Novatar"
				className={styles.pageNotFound__illustration__image}
			/>
			<div className={styles.pageNotFound__content}>
				<h1 className="headline-large-font-clean">404</h1>
				<span className={cx('body-font-20', styles.pageNotFound__content__description)}>
					The page you’re looking for isn’t found. We suggest to return to the home page.
				</span>
				<Button
					size="small"
					disabled={false}
					isLoading={false}
					width={199}
					height={64}
					heightToWidth="high"
					to="/"
				>
					back to home
				</Button>
			</div>
		</div>
	);
};
