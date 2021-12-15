import React from 'react';

import { CheckIcon } from 'components/common/icons/CheckIcon';
import { TextWrapper, TextWrapperProps } from 'components/common/inputs/TextWrapper/TextWrapper';

import 'components/common/inputs/Checkbox/Checkbox.scss';

export interface CheckboxProps
	extends TextWrapperProps,
		React.InputHTMLAttributes<HTMLInputElement> {}

export const Checkbox: React.FC<CheckboxProps> = ({
	children,
	status,
	helpText,
	tooltip,
	inputLabel,
	...props
}) => {
	return (
		<TextWrapper status={status} helpText={helpText} tooltip={tooltip} inputLabel={inputLabel}>
			<label className="checkbox">
				<input className="checkbox__input" type="checkbox" {...props} />
				<span className="checkbox__text">
					<CheckIcon className="checkbox__check-icon" />
					{children}
				</span>
			</label>
		</TextWrapper>
	);
};
