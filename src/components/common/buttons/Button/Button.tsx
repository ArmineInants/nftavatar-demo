import React, { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import cx from 'classnames';

import { RightArrowIcon } from 'components/common/icons/RightArrowIcon';
import style from 'components/common/buttons/Button/Button.module.scss';
import { Loader } from 'components/common/Loader/Loader';
import transparent from './images/transparent.svg';
import white from './images/default.svg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	buttonType?: 'default' | 'transparent' | 'void' | 'mars' | 'dark' | 'sea';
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
	size?: 'large' | 'medium' | 'small';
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
	widht?: number;
}

export const Button: React.FC<ButtonProps> = ({
	children,
	icon = false,
	buttonType = 'default',
	elevation = true,
	fullWidth = false,
	fullHeight = false,
	size = 'small',
	fontSize = 'small',
	to,
	classNames = [],
	isLoading = false,
	disabled = false,
	onClick,
	loadingSettings,
	animatedArrow = false,
	height = 48,
	widht = 181,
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

	return wrapper(
		<button
			style={{ width: `${widht}px`, height: `${height}px` }}
			className={cx(
				style['button'],
				style[`button-${buttonType}`],
				elevation && style[`button-${buttonType}--elevation`],
				!elevation && buttonType === 'default' && style[`button-${buttonType}--flat`],
				style[`button-${buttonType}--${size}`],
				`button-${fontSize}-font`,
				fullWidth && style[`button--full-width`],
				fullHeight && style[`button--full-height`],
				icon && icon !== true && style[`button--${icon.side}`],
				classNames.join(' ')
			)}
			disabled={disabled}
			{...(!isLoading && { onClick })}
			{...props}
		>
			<img
				style={{
					position: 'absolute',
					top: '0px',
					left: '0px',
					width: `${widht}px`,
					height: `${height}px`,
					zIndex: -1,
				}}
				src={buttonType === 'transparent' ? transparent : white}
				alt={''}
			/>
			{isLoading && (
				<>
					<Loader
						size={24}
						className={style.button__loader}
						color={buttonType === 'default' ? 'grey' : 'white'}
						addonAfter={loadingSettings?.addonAfter}
					/>
				</>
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
