import React, { useState } from 'react';
import cx from 'classnames';
import { TextField, TextFieldProps } from 'components/common/inputs/TextField/TextField';
import { LoupeIcon } from 'components/common/icons/search/LoupeIcon';
import style from 'components/common/inputs/SearchLine/SearchLine.module.scss';

export const SearchLine: React.FC<TextFieldProps> = ({ ...props }) => {
	const [isFocused, setIsFocused] = useState<boolean>(false);

	return (
		<div className={style.searchLine}>
			<LoupeIcon
				className={cx(
					style.searchLine__loupe,
					isFocused ? style.isFocused : style.isNotFocused
				)}
			/>
			<TextField
				classNames={[style.searchLine__field]}
				// icon={{
				// 	component: <CrossIcon />,
				// 	side: 'right',
				// }}
				onFocus={() => setIsFocused(true)}
				onBlur={() => setIsFocused(false)}
				theme="dark"
				{...props}
			/>
		</div>
	);
};
