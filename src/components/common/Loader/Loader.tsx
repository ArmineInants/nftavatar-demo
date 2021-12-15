import React from 'react';
import cx from 'classnames';
import 'components/common/Loader/Loader.scss';
import { ReactNode } from 'react-markdown';

export interface LoaderProps {
	isActive?: boolean;
	size?: number;
	className?: string;
	color?: 'white' | 'grey';
	addonAfter?: ReactNode;
}

export const Loader: React.FC<LoaderProps> = ({
	isActive = true,
	size = 40,
	className,
	color = 'grey',
	addonAfter,
}) => {
	return (
		<>
			{isActive && (
				<div className={cx('loader-wrapper', className)}>
					<div
						className={cx('loader', `loader--${color}`)}
						style={{ width: size + 'px', height: size + 'px' }}
					/>
					{addonAfter && <div className={cx('addon-after')}>{addonAfter}</div>}
				</div>
			)}
		</>
	);
};
