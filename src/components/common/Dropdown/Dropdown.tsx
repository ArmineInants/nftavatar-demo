import React, { Dispatch, SetStateAction, useEffect, useState } from 'react';
import cx from 'classnames';
import { Button, ButtonProps } from 'components/common/buttons/Button/Button';
import { AngleBottomIcon } from 'components/common/icons/AngleBottomIcon';
import style from 'components/common/Dropdown/Dropdown.module.scss';
import isUndefined from 'lodash/isUndefined';

interface DropdownProps {
	dropSide?: 'left' | 'right';
	textFieldValue: string;
	dropdownWidth?: string;
	isOpened?: boolean;
	onChangeOpenState?: (newState: boolean) => any;
	onOpenCloseCallback?: (isOpened: boolean) => any;
	onButtonClick?: (currentState: boolean) => any;
	icon?: ButtonProps['icon'];
	buttonClassNames?: string;
	className?: string;
	childClassNames?: string;
	openStateClassName?: string;
}

export const Dropdown: React.FC<DropdownProps> = ({
	children,
	dropSide = 'right',
	textFieldValue,
	dropdownWidth = 'max-content',
	isOpened,
	onChangeOpenState,
	onOpenCloseCallback,
	icon,
	buttonClassNames,
	className,
	childClassNames,
	openStateClassName,
	onButtonClick,
}) => {
	// For controllable state there is an optional isOpened state
	let [isOpenedState, setIsOpened]: [
		boolean,
		Dispatch<SetStateAction<boolean>> | ((newState: boolean) => any)
	] = useState<boolean>(false);
	if (!isUndefined(isOpened) && !isUndefined(onChangeOpenState)) {
		isOpenedState = isOpened;
		setIsOpened = onChangeOpenState;
	}

	useEffect(() => {
		onOpenCloseCallback && onOpenCloseCallback(isOpenedState);
	}, [isOpenedState, onOpenCloseCallback]);

	return (
		<>
			<div className={cx(style.dropdown, className)}>
				<Button
					onClick={() => {
						setIsOpened(!isOpenedState);
						onButtonClick && onButtonClick(isOpenedState);
					}}
					buttonType="default"
					elevation={false}
					size="small"
					classNames={cx(
						style.dropdown__button,
						isOpenedState && (openStateClassName || style['dropdown__button--active']),
						buttonClassNames
					).split(' ')}
					icon={
						icon
							? icon
							: {
									component: isOpenedState ? (
										<AngleBottomIcon />
									) : (
										<AngleBottomIcon isRotateBy180 />
									),
									gap: 6,
									side: 'right',
							  }
					}
				>
					{textFieldValue}
				</Button>
				<div
					style={{ width: dropdownWidth }}
					className={cx(
						style.dropdown__child,
						isOpenedState && style[`dropdown__child--active`],
						dropSide === 'left' && style[`dropdown__child--left-side`],
						childClassNames
					)}
				>
					{children}
				</div>
			</div>
		</>
	);
};
