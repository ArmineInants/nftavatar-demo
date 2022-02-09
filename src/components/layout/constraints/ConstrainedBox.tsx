import style from 'components/layout/constraints/ConstrainedBox.module.scss';
import cx from 'classnames';
import React from 'react';

interface IConstrainedBoxProps {
	wrapperClass?: string;
	boxClass?: string;
	unstyled?: boolean;
}

export const ConstrainedBox: React.FC<IConstrainedBoxProps> = ({
	children,
	wrapperClass,
	boxClass,
	unstyled,
}) => {
	return (
		<div className={cx(style.constrainedWrapper, wrapperClass, unstyled ? style.padless : '')}>
			<div className={cx(style.constrainedBox, boxClass, unstyled ? style.padless : '')}>
				{children}
			</div>
		</div>
	);
};
