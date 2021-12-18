import React from 'react';
import cx from 'clsx';
import style from 'components/common/BlurredFigure/BlurredFigure.module.scss';

interface IBlurredFigureProps {
	className?: string;
	figure?: 'circle' | 'ellipse'
}

export const BlurredFigure: React.FC<IBlurredFigureProps> = ({
	className,
	figure = 'circle',
}) => (
	<div
		className={cx(
			style['blurred-figure'],
			style[`blurred-figure--${figure}`],
			className
		)}
	/>
);
