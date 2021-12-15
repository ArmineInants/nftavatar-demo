import React, { ChangeEvent } from 'react';
import cx from 'classnames';

import style from 'components/pages/dragon/DragonName/ChangeNameInput/ChangeNameInput.module.scss';
import { CrossIcon } from 'components/common/icons/CrossIcon';
import { langService } from 'services/LangService';
interface IChangeNameInputProps {
	value: string;
	onChange: (e: ChangeEvent<HTMLInputElement>) => void;
	onSave: () => void;
	onCancel: () => void;
	error: boolean;
}

export const ChangeNameInput: React.FC<IChangeNameInputProps> = (props) => {
	const { value, onChange, onSave, onCancel, error } = props;

	return (
		<div className={style.changeNameInputWrapper}>
			<input
				className={cx('body-medium-font', style.textField)}
				onChange={onChange}
				value={value}
				autoFocus
				maxLength={30}
			/>
			<div className={style.buttonsWrapper}>
				<button
					className={cx('body-micro-font', style.saveButton)}
					onClick={onSave}
					disabled={error}
				>
					{langService.getTranslationByPath('common', 'save')}
				</button>
				<div className={style.cancelButton} onClick={onCancel}>
					<CrossIcon />
				</div>
			</div>
		</div>
	);
};
