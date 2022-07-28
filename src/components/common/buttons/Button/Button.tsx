import React, { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import cx from 'classnames';

import { RightArrowIcon } from 'components/common/icons/RightArrowIcon';
import style from 'components/common/buttons/Button/Button.module.scss';
import { Loader } from 'components/common/Loader/Loader';
import { ReactComponent as BatteryLeft } from './images/battery-left-yellow.svg';
import { ReactComponent as BatteryRight } from './images/battery-right-yellow.svg';
import { ReactComponent as BatteryRightBig } from './images/battery-right-yellow-big.svg';
import lines from './images/lines-yellow.png';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	buttonType?: 'default' | 'transparent' | 'blue' | 'void' | 'mars' | 'dark' | 'battery' | 'gold' | 'dark-blue-transparent' | 'dark-blue' | 'pink';
	batterySize?: 'big' | 'small',
	icon?:
		| {
				component: React.ReactNode;
				gap: number;
				side: 'left' | 'right';
				isDefaultSize?: boolean;
		  }
		| boolean;
	elevation?: boolean;
	fullWidth?: boolean;
	fullHeight?: boolean;
	bordered?: boolean;
	size?: 'large' | 'medium' | 'small';
	heightToWidth?: 'default' | 'thin' | 'xthin' | 'high' | 'xhigh';
	fontSize?: 'large' | 'small';
	to?: string;
	classNames?: string[];
	isLoading?: boolean;
	disabled?: boolean;
	animatedArrow?: boolean;
	loadingSettings?: {
		addonAfter: ReactNode;
	};
	height?: number;
	width?: number;
	brackets?: boolean;
	lines?: boolean;
	animated?: boolean;
	accent?: boolean;
	dontSetInlineSize?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
	children,
	icon = false,
	buttonType = 'default',
	batterySize= 'small',
	elevation = false,
	fullWidth = false,
	fullHeight = false,
	size = 'small',
	fontSize = 'small',
	to,
	classNames = [],
	isLoading = false,
	bordered = false,
	disabled = false,
	onClick,

	loadingSettings,
	animatedArrow = false,
	height = 48,
	width = 183,
	heightToWidth = 'default',
	brackets = false,
	animated = false,
	accent = false,
	dontSetInlineSize = false,
	...props
}) => {
	const wrapper = (button: React.ReactElement) => {
		if (to && !disabled) {
			if (to.startsWith('/')) {
				return <Link to={to}>{button}</Link>;
			} else {
				return (
					<a className="buttonLinkWrapper" target="_blank" rel="noreferrer" href={to}>
						{button}
					</a>
				);
			}
		}

		return button;
	};

	if (buttonType === 'battery') {
		width = batterySize === 'small' ? 226 : 264;
		height = 80;
	}
	if (buttonType === 'transparent') {
		width = width - 2;
		height = height - 2;
	}

	return wrapper(
		<button
			style={dontSetInlineSize ? {} : { width: `${width}px`, height: `${height}px` }}
			className={cx(
				style['button'],
				style[`button-${buttonType}`],
				bordered === true && !disabled && style[`button-bordered`],
				elevation && style[`button-${buttonType}--elevation`],
				!elevation && buttonType === 'default' && style[`button-${buttonType}--flat`],
				style[`button-${buttonType}--${size}`],
				fullWidth && style[`button--full-width`],
				fullHeight && style[`button--full-height`],
				icon && icon !== true && style[`button--${icon.side}`],
				height === 48 ? 'button-small-font' : 'button-large-font',
				(disabled || isLoading) && style.disabled,
				animated && style.animated,
				classNames.join(' ')
			)}
			disabled={disabled || isLoading}
			{...(!isLoading && { onClick })}
			{...props}
		>
			{buttonType === 'transparent' && (
				<div className={cx(style.button__background, !!accent && style.accent)} />
			)}
			{buttonType === 'gold' && (
				<div className={style.boxShadow} />
			)}
			{buttonType === 'battery' && (
				<>
					<img src={lines} alt={''} className={style.lines} />
					<div className={style.background}>
						<BatteryLeft className={style.backgroundleft} />
						{
							batterySize === 'big'
								? <BatteryRightBig className={style.backgroundright} />
								: <BatteryRight className={style.backgroundright} />
						}
						<div className={`${style.boxShadow} ${batterySize === 'big' ? style.big : ''}`} />
					</div>
				</>
			)}

			{isLoading && (
				<Loader
					size={28}
					className={style.button__loader}
					color={buttonType === 'default' ? 'grey' : 'white'}
					addonAfter={loadingSettings?.addonAfter}
				/>
			)}
			<div
				className={cx(
					style.button__children,
					isLoading && style[`button__children--hidden`]
				)}
			>
				{typeof children === 'string' ? <span>{children}</span> : children}
				{icon &&
					(icon === true ? (
						<RightArrowIcon
							className={cx(
								style.button__icon,
								!!animatedArrow && style.animatedArrow
							)}
						/>
					) : (
						<>
							<div style={{ width: icon.gap }} />
							<div
								className={cx(
									!icon.isDefaultSize && style[`button__custom-icon-wrapper`],
									!!animatedArrow && style.animatedArrow
								)}
							>
								{icon.component}
							</div>
						</>
					))}
			</div>
		</button>
	);
};
