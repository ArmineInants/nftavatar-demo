import React, { useEffect, useRef } from 'react';
import cx from 'classnames';
import { TextWrapper, TextWrapperProps } from 'components/common/inputs/TextWrapper/TextWrapper';

import style from 'components/common/inputs/TextArea/TextArea.module.scss';
import { EWrapperStatus } from 'enum/wrapperStatus';

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLElement>, TextWrapperProps {
	fullWidth?: boolean;
	charLimit?: {
		maxChars: number;
		onExceed: (value: string) => void;
	};
	value: string;
	isReadOnly?: boolean;
	onBlur?: (e: React.FocusEvent<HTMLTextAreaElement>) => any;
	onFocus?: (e: React.FocusEvent<HTMLTextAreaElement>) => any;
}

export const TextArea: React.FC<TextAreaProps> = ({
	fullWidth = false,
	status,
	helpText,
	tooltip,
	inputLabel,
	charLimit = null,
	value,
	isReadOnly = false,
	onBlur,
	onFocus,
	...props
}) => {
	const textareaWrapperRef = useRef<any>(null);

	useEffect(() => {
		if (charLimit !== null) {
			if (value.length > charLimit.maxChars) {
				charLimit.onExceed(value);
			}
		}
	}, [value]);

	useEffect(() => {
		if (status === EWrapperStatus.Error)
			textareaWrapperRef.current?.classList?.add(style['textarea-wrapper--error']);
		else textareaWrapperRef.current?.classList?.remove(style['textarea-wrapper--error']);
	}, [status]);

	return (
		<TextWrapper helpText={helpText} tooltip={tooltip} inputLabel={inputLabel}>
			<div ref={textareaWrapperRef} className={cx(style['textarea-wrapper'], 'field')}>
				<textarea
					className={cx(style['textarea'], fullWidth && style['textarea--full-width'])}
					value={value}
					onFocus={(e) => {
						textareaWrapperRef.current?.classList?.add(
							style['textarea-wrapper--focused']
						);
						onFocus && onFocus(e);
					}}
					onBlur={(e) => {
						textareaWrapperRef.current?.classList?.remove(
							style['textarea-wrapper--focused']
						);
						onBlur && onBlur(e);
					}}
					readOnly={isReadOnly}
					{...props}
				/>
				{charLimit !== null && charLimit.maxChars > 0 && (
					<span className={cx(style['textarea__char-limit'], 'moon-font-color')}>
						{value.length}/{charLimit.maxChars}
					</span>
				)}
			</div>
		</TextWrapper>
	);
};
