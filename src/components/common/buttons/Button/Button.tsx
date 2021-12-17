import React, { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import cx from 'classnames';

import { RightArrowIcon } from 'components/common/icons/RightArrowIcon';
import style from 'components/common/buttons/Button/Button.module.scss';
import { Loader } from 'components/common/Loader/Loader';
import transparent from './images/transparent.svg';
import transparentThin from './images/transparent-xthin.svg'; //replace when will have in design
import transparentXThin from './images/transparent-xthin.svg';
import transparentHigh from './images/transparent-high.svg';
import transparentXHigh from './images/transparent-xhigh.svg';




import white from './images/white-thin.svg'; //replace when will have in design
import whiteThin from './images/white-thin.svg';
import whiteXThin from './images/white-xthin.svg';
import whiteHigh from './images/white-thin.svg'; //replace when will have in design
import whiteXHigh from './images/white-thin.svg'; //replace when will have in design
import { ReactComponent as BracketsIcon } from './images/brackets.svg';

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
	widht?: number;
	brackets?: boolean;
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
	heightToWidth = 'default',
    brackets = false,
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

	const getBoxSrc = () => {
		switch (heightToWidth) {
			case 'xthin': {
				return buttonType === 'transparent' ? transparentXThin : whiteXThin;
			}
			case 'thin': {
				return buttonType === 'transparent' ? transparentThin : whiteThin;
			}
			case 'high': {
				return buttonType === 'transparent' ? transparentHigh : whiteHigh;
			}
			case 'xhigh': {
				return buttonType === 'transparent' ? transparentXHigh : whiteXHigh;
			}
			default: {
				return buttonType === 'transparent' ? transparent : white;
			}
		}

	}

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
				src={getBoxSrc()}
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
			{
				brackets && (
					<>
						<BracketsIcon className={style['button__brackets-left-top']} />
						<BracketsIcon className={style['button__brackets-right-bottom']} />
					</>
				)
			}
		</button>
	);
};
