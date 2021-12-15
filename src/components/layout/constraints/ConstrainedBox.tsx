import style from 'components/layout/constraints/ConstrainedBox.module.scss';
import cx from 'classnames';
import React from 'react';

interface IConstrainedBoxProps {
	wrapperClass?: string;
	boxClass?: string;
}

export const ConstrainedBox: React.FC<IConstrainedBoxProps> = ({
	children,
	wrapperClass,
	boxClass,
}) => {
	return (
		<div className={cx(style.constrainedWrapper, wrapperClass)}>
			<div className={cx(style.constrainedBox, boxClass)}>{children}</div>
		</div>
	);
};
