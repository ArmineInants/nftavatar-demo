import React from 'react';
import cx from 'classnames';
import { TextField } from 'components/common/inputs/TextField/TextField';
import { EWrapperStatus } from 'enum/wrapperStatus';
import styles from 'components/forms/userSettings/UserSettingsForm.module.scss';
import { langService } from 'services/LangService';

export interface IUserSettingsProps {
	nickname: string;
	// email: string;
	formValidationState: {
		nickname: boolean;
		// email: boolean;
	};
	onChangeNickname: (newVal: string) => void;
	// onChangeEmail: (newVal: string) => void;
}

export const UserSettingsForm: React.FC<IUserSettingsProps> = ({
	nickname,
	//email,
	formValidationState,
	onChangeNickname,
	//onChangeEmail,
}) => {
	return (
		<React.Fragment>
			<div className={styles['settings-form__input']}>
				<TextField
					inputLabel={{
						name: langService.getTranslationByPath('profile', 'settings', 'nickname'),
						isRequired: false,
					}}
					required
					status={
						!formValidationState.nickname
							? EWrapperStatus.Error
							: EWrapperStatus.Default
					}
					value={nickname || ''}
					onChange={(e) => onChangeNickname(e.target.value)}
					placeholder={langService.getTranslationByPath(
						'profile',
						'settings',
						'nicknamePlaceholder'
					)}
					theme="dark"
					fullWidth
				/>
				{!formValidationState.nickname && (
					<span
						className={cx(
							'body-micro-font',
							'lion-font-color',
							styles['settings-form__error-text']
						)}
					>
						{langService.getTranslationByPath('profile', 'settings', 'wrongNickname')}
					</span>
				)}
				<span
					className={cx(
						'body-small-font',
						'simple-font-color',
						styles['settings-form__helper-text']
					)}
				>
					{langService.getTranslationByPath('profile', 'settings', 'nicknameDisclaimer')}
				</span>
			</div>
			{/*<div className={styles['settings-form__input']}>
				<TextField
					inputLabel={{
						name: langService.getTranslationByPath('profile', 'settings', 'email'),
						isRequired: false,
					}}
					required
					status={
						!formValidationState.email ? EWrapperStatus.Error : EWrapperStatus.Default
					}
					value={email || ''}
					onChange={(e) => onChangeEmail(e.target.value)}
					placeholder={langService.getTranslationByPath(
						'profile',
						'settings',
						'emailPlaceholder'
					)}
					theme="dark"
					fullWidth
				/>
				{!formValidationState.email && (
					<span
						className={cx(
							'body-micro-font',
							'lion-font-color',
							styles['settings-form__error-text']
						)}
					>
						{langService.getTranslationByPath('profile', 'settings', 'wrongEmail')}
					</span>
				)}
				<span
					className={cx(
						'body-small-font',
						'simple-font-color',
						styles['settings-form__helper-text']
					)}
				>
					{langService.getTranslationByPath('profile', 'settings', 'emailDisclaimer')}
				</span>
			</div>*/}
		</React.Fragment>
	);
};
