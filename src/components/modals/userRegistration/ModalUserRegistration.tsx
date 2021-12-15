import React from 'react';
import { observer } from 'mobx-react-lite';
import cx from 'classnames';
import { controller } from 'controllers/RootController';
import { Modal } from 'components/common/modal/Modal';
import { UserAuthForm } from 'components/forms/userAuth/UserAuthForm';
import style from 'components/modals/userRegistration/ModalUserRegistration.module.scss';
import { langService } from 'services/LangService';
import { EAsyncState } from 'enum/async';
import { Link } from 'react-router-dom';
import { ERoute } from 'enum/route';
import { Button } from 'components/common/buttons/Button/Button';
import { Checkbox } from 'components/common/inputs/Checkbox/Checkbox';

export const ModalUserRegistration: React.FC = observer(() => {
	const { isRegistrationOpened, registrationState, isAgreed, toggleAgree } =
		controller.registration;
	const {
		draftNickname,
		changeNickname,
		/*changeEmail,draftEmail,*/ isValid,
		formValidationState,
	} = controller.registration.form;

	return (
		<Modal
			header={{
				type: 'text',
				content: langService.getTranslationByPath('auth', 'createAccount'),
			}}
			isOpened={isRegistrationOpened}
			// onSubmit={controller.registration.register}
			onCancel={controller.registration.closeRegistration}
			isSubmitEnabled={isValid}
			isLoadingSubmitButton={registrationState === EAsyncState.PENDING}
			footer={
				<>
					<div className={style.acceptWrap}>
						<h6
							className={cx(
								'body-micro-font',
								'moon-font-color',
								style.ModalUserRegistrationFooter
							)}
						>
							<Checkbox
								onChange={(e) => toggleAgree(e.target.checked)}
								checked={isAgreed}
								disabled={false}
							>
								{langService.getTranslationReactNode(
									(path) => path('auth', 'createAccountDisclaimer'),
									(t) =>
										t(
											<Link
												target="_blank"
												rel="noreferrer"
												to={ERoute.TermsOfUse}
												className="accent-font-color"
											>
												{langService.getTranslationByPath(
													'pages',
													'terms',
													'title'
												)}{' '}
											</Link>,
											<Link
												target="_blank"
												rel="noreferrer"
												to={ERoute.PrivacyPolicy}
												className="accent-font-color"
											>
												{langService.getTranslationByPath(
													'pages',
													'privacy',
													'title'
												)}{' '}
											</Link>
										)
								)}
							</Checkbox>
						</h6>
					</div>
					<Button
						buttonType="void"
						size="medium"
						disabled={
							!isValid || registrationState === EAsyncState.PENDING || !isAgreed
						}
						onClick={controller.registration.register}
						isLoading={registrationState === EAsyncState.PENDING}
						fullWidth
					>
						{langService.getTranslationByPath('common', 'continue')}
					</Button>
				</>
			}
		>
			<div className={style.ModalUserRegistration}>
				<p
					className={cx(
						'body-medium-font',
						'moon-font-color',
						style.ModalUserRegistrationDescription
					)}
				>
					{langService.getTranslationByPath('auth', 'createAccountDescription')}
				</p>
				<UserAuthForm
					/*email={draftEmail}*/
					nickname={draftNickname}
					formValidationState={formValidationState}
					/*onChangeEmail={changeEmail}*/
					onChangeNickname={changeNickname}
				/>
			</div>
		</Modal>
	);
});
