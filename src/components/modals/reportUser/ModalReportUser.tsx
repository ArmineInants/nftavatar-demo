import React, { useRef } from 'react';
import { observer } from 'mobx-react-lite';
import cx from 'classnames';
import { TextArea } from 'components/common/inputs/TextArea/TextArea';
import { Modal } from 'components/common/modal/Modal';
import { controller } from 'controllers/RootController';
import style from 'components/modals/reportUser/ModalReportUser.module.scss';
import { EWrapperStatus } from 'enum/wrapperStatus';
import { langService } from 'services/LangService';
import { Button } from 'components/common/buttons/Button/Button';
import { addPaddingForKeyboard, removePaddingForKeyboard } from 'utils/responsive';

export const ModalReportUser: React.FC = observer(() => {
	const modalContentNode = useRef<HTMLDivElement>(null);
	const { isOpenedReportModal, closeReportModal, reportUser } = controller.userProfile;
	const { setTextFieldValue, textFieldValue, isValidForm, validate, reset } =
		controller.userProfile.form;

	return (
		<Modal
			header={{
				type: 'text',
				content: langService.getTranslationByPath('user', 'reportUser'),
			}}
			isOpened={isOpenedReportModal}
			onCancel={() => {
				closeReportModal();
				reset();
			}}
			contentClassNames={[style.modalContent]}
			maxWidth={'464px'}
			showCancelButton={false}
			showSubmitButton={false}
			isRemovedBottomPadding
		>
			<div ref={modalContentNode} className={style.ModalReportUser}>
				<p
					className={cx(
						'body-medium-font',
						'moon-font-color',
						style.ModalReportUserDescription
					)}
				>
					{langService.getTranslationByPath('user', 'report', 'reportDescription')}
				</p>
				<TextArea
					onInput={(e: React.ChangeEvent<HTMLInputElement>) =>
						setTextFieldValue(e.target.value)
					}
					onFocus={() =>
						addPaddingForKeyboard(modalContentNode.current, {
							isMinKeyboard: true,
							isSet100Height: true,
						})
					}
					onBlur={() => removePaddingForKeyboard(modalContentNode.current)}
					value={textFieldValue}
					inputLabel={{
						name: langService.getTranslationByPath('report', 'reportLabel'),
						isRequired: false,
					}}
					placeholder={langService.getTranslationByPath('report', 'reportPlaceholder')}
					charLimit={{
						maxChars: 500,
						onExceed: (value: string) => setTextFieldValue(value.slice(0, 500)),
					}}
					status={
						!isValidForm && textFieldValue.length
							? EWrapperStatus.Error
							: EWrapperStatus.Default
					}
					rows={7}
					autoFocus
					fullWidth
				/>
				<div className={style.buttons}>
					<Button
						onClick={() => {
							closeReportModal();
							reset();
						}}
						size="medium"
						fontSize="small"
						buttonType="default"
					>
						{langService.getTranslationByPath('common', 'cancel')}
					</Button>
					<Button
						classNames={[style.buttons__submit]}
						onClick={() => {
							validate();
							reportUser();
						}}
						size="medium"
						fontSize="small"
						buttonType="void"
						disabled={!isValidForm}
					>
						{langService.getTranslationByPath('common', 'submitReport')}
					</Button>
				</div>
			</div>
		</Modal>
	);
});
