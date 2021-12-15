import React from 'react';
import { observer } from 'mobx-react-lite';
import cx from 'classnames';
import { controller } from 'controllers/RootController';
import { UserSettingsForm } from 'components/forms/userSettings/UserSettingsForm';
import { Button } from 'components/common/buttons/Button/Button';
import { ChangeAvatar } from 'components/pages/cabinet/settings/ChangeAvatar/ChangeAvatar';
import { ContentLayout } from 'components/layout/contentLayout/ContentLayout';
import { ERoute } from 'enum/route';
import styles from 'components/pages/cabinet/settings/CabinetSettings.module.scss';
import { langService } from 'services/LangService';
import { EAsyncState } from 'enum/async';

export const CabinetSettings: React.FC = observer(() => {
	const {
		draftNickname /*, draftEmail changeEmail, */,
		changeNickname,
		isValid,
		formValidationState,
	} = controller.settings.form;
	const { changeSettingsState } = controller.settings;
	const { openDisableWalletModal } = controller.wallet;
	const { walletId } = controller.currentUser;

	const handleSaveChanges = (e: React.FormEvent) => {
		e.preventDefault();
		controller.settings.changeSettings();
	};

	const walletStripped = walletId !== null ? `${walletId.slice(0, 7)}` : '';

	return (
		<ContentLayout
			title={langService.getTranslationByPath('profile', 'settings', 'title')}
			breadcrumbs={[
				{
					text: langService.getTranslationByPath('pages', 'main', 'title'),
					link: ERoute.Main,
				},
				{
					text: langService.getTranslationByPath('pages', 'profile', 'title'),
					link: ERoute.Cabinet,
				},
				{
					text: langService.getTranslationByPath('pages', 'settings', 'title'),
				},
			]}
			wrapperClass={styles['edit-profile']}
			titleClass={styles['edit-profile__title']}
		>
			<ChangeAvatar />
			<form onSubmit={handleSaveChanges}>
				<div className={styles['edit-profile__form']}>
					<UserSettingsForm
						/*email={draftEmail}*/
						nickname={draftNickname}
						formValidationState={formValidationState}
						/*onChangeEmail={changeEmail}*/
						onChangeNickname={changeNickname}
					/>
				</div>
				<div className={styles['edit-profile__submit']}>
					<Button
						classNames={[styles['edit-profile__submit-button']]}
						type="submit"
						buttonType="void"
						size="large"
						fontSize="large"
						disabled={!isValid || changeSettingsState === EAsyncState.PENDING}
						isLoading={changeSettingsState === EAsyncState.PENDING}
						fullWidth
					>
						{langService.getTranslationByPath('common', 'saveChanges')}
					</Button>
				</div>
			</form>
			<div className={styles['edit-profile__disable-wallet']}>
				<div className={styles['edit-profile__wallet']}>
					<h3 className="headline-micro-font sky-font-color">
						{langService.getTranslationByPath('common', 'wallet')}
					</h3>
					<span
						className={cx(
							'body-medium-font',
							'simple-font-color',
							styles['edit-profile__wallet__value']
						)}
					>
						{langService.getTranslationText(
							(path) => path('profile', 'settings', 'yourWalletAddress'),
							(t) => t(walletStripped)
						)}
					</span>
				</div>
				<Button
					buttonType="default"
					classNames={[styles['edit-profile__disable-btn']]}
					size="medium"
					onClick={openDisableWalletModal}
					elevation
					fullWidth
				>
					{langService.getTranslationByPath(
						'profile',
						'settings',
						'disconnectWalletAction'
					)}
				</Button>
			</div>
		</ContentLayout>
	);
});
