import React from 'react';
import cx from 'classnames';
import { TextWrapper, TextWrapperProps } from 'components/common/inputs/TextWrapper/TextWrapper';

import style from 'components/common/inputs/TextField/TextField.module.scss';

export interface TextFieldProps
	extends React.InputHTMLAttributes<HTMLInputElement>,
		TextWrapperProps {
	fullWidth?: boolean;
	icon?: { component: React.ReactNode; side: 'left' | 'right' };
	onIconClick?: (e: any) => void;
	cursorPointer?: boolean;
	classNames?: string[];
	isHiddenIcon?: boolean;
	theme?: 'light' | 'dark';
}

export const TextField: React.FC<TextFieldProps> = ({
	fullWidth = false,
	status,
	helpText,
	tooltip,
	inputLabel,
	icon,
	onIconClick,
	classNames = [],
	cursorPointer,
	isHiddenIcon = false,
	theme = 'light',
	wrapperTheme,
	...props
}) => {
	return (
		<>
			<TextWrapper
				status={status}
				helpText={helpText}
				tooltip={tooltip}
				inputLabel={inputLabel}
				wrapperTheme={theme}
			>
				<div
					className={cx(
						style['text-field-wrapper'],
						fullWidth && style['text-field-wrapper--full-width'],
						icon && style[`text-field-wrapper--${icon.side}-side-icon`]
					)}
				>
					<input
						className={cx(
							'field',
							style['text-field'],
							'body-medium-font',
							icon && style['text-field--icon-padding'],
							cursorPointer && style['text-field--cursor-pointer'],
							style[`text-field--${theme}`],
							classNames.join(' ')
						)}
						type="text"
						{...props}
					/>
					{icon && !isHiddenIcon && (
						<div
							onClick={onIconClick}
							className={cx(
								style['text-field__icon'],
								onIconClick && style['text-field__icon--pointer']
							)}
						>
							{icon.component}
						</div>
					)}
				</div>
			</TextWrapper>
		</>
	);
};
