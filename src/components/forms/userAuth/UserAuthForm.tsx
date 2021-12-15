import React from 'react';
import { TextField } from 'components/common/inputs/TextField/TextField';
import { EWrapperStatus } from 'enum/wrapperStatus';
import { CrossIcon } from 'components/common/icons/CrossIcon';
import { langService } from 'services/LangService';

export interface IUserAuthProps {
	nickname: string;
	// email: string;
	formValidationState: {
		nickname: boolean;
		// email: boolean;
	};
	onChangeNickname: (newVal: string) => void;
	// onChangeEmail: (newVal: string) => void;
}

export const UserAuthForm: React.FC<IUserAuthProps> = ({
	nickname,
	// email,
	formValidationState,
	onChangeNickname,
	// onChangeEmail,
}) => {
	return (
		<div>
			{/*<TextField
				inputLabel={{
					name: langService.getTranslationByPath('profile', 'settings', 'email'),
					isRequired: false,
				}}
				required
				status={
					!formValidationState.email && email !== ''
						? EWrapperStatus.Error
						: EWrapperStatus.Default
				}
				value={email || ''}
				onChange={(e) => onChangeEmail(e.target.value)}
				placeholder={langService.getTranslationByPath(
					'profile',
					'settings',
					'emailPlaceholder'
				)}
				icon={{ component: <CrossIcon />, side: 'right' }}
				onIconClick={() => {
					onChangeEmail('');
				}}
				isHiddenIcon={email === ''}
				fullWidth
			/>
			<br />*/}
			<TextField
				inputLabel={{
					name: langService.getTranslationByPath('profile', 'settings', 'nickname'),
					isRequired: false,
				}}
				required
				status={
					!formValidationState.nickname && nickname !== ''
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
				icon={{ component: <CrossIcon />, side: 'right' }}
				onIconClick={() => {
					onChangeNickname('');
				}}
				isHiddenIcon={nickname === ''}
				fullWidth
			/>
		</div>
	);
};
