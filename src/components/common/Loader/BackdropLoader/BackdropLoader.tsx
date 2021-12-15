import React from 'react';
import cx from 'classnames';

import { Loader, LoaderProps } from 'components/common/Loader/Loader';
import styles from 'components/common/Loader/BackdropLoader/BackdropLoader.module.scss';

interface BackdropLoaderProps {
	className?: string;
	loaderProps?: LoaderProps;
}

export const BackdropLoader: React.FC<BackdropLoaderProps> = ({ className, loaderProps }) => {
	return (
		<div className={cx(styles.backdropLoader, className)}>
			<Loader {...loaderProps} color={'white'} />
		</div>
	);
};
